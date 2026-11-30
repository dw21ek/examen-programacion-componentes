$ErrorActionPreference = "Stop"

# Compila Vite, copia dist/ a Cordova, genera APK debug/release y firma con apksigner
$ProyectoDir = Split-Path -Parent $PSScriptRoot
$DistDir     = Join-Path $ProyectoDir "dist"
$CordovaDir  = Join-Path $ProyectoDir "cordova-app"
$ApkOutDir   = Join-Path $ProyectoDir "apk"
$SigningDir  = Join-Path $ProyectoDir "signing"
$Keystore    = Join-Path $SigningDir "tiendatech-release.keystore"
$KeyAlias    = "tiendatech"
$StorePass   = "TiendaTech2026"

# Usar JBR de Android Studio (JDK 21) y Android SDK local
$StudioJbr = "C:\Program Files\Android\Android Studio\jbr"
if (Test-Path "$StudioJbr\bin\java.exe") {
    $env:JAVA_HOME = $StudioJbr
}

$DefaultSdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
if (-not $env:ANDROID_HOME -and (Test-Path $DefaultSdk)) {
    $env:ANDROID_HOME = $DefaultSdk
}
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME

$BuildToolsRoot = Join-Path $env:ANDROID_HOME "build-tools"
$LatestBuildTools = Get-ChildItem $BuildToolsRoot -Directory |
    Sort-Object { [version]$_.Name } -Descending |
    Select-Object -First 1

$GradleBat = Get-ChildItem "$env:USERPROFILE\.gradle\wrapper\dists" -Recurse -Filter "gradle.bat" -ErrorAction SilentlyContinue | Select-Object -First 1
$GradleBin = if ($GradleBat) { Split-Path -Parent $GradleBat.FullName } else { "" }

$env:PATH = "$env:JAVA_HOME\bin;$($LatestBuildTools.FullName);$env:ANDROID_HOME\platform-tools;$GradleBin;$env:PATH"

Push-Location $ProyectoDir
try {
    npm run build
} finally {
    Pop-Location
}

if (-not (Test-Path (Join-Path $CordovaDir "config.xml"))) {
    cordova create $CordovaDir com.edwin.exacomp "TiendaTech"
}

$ConfigXmlPath = Join-Path $CordovaDir "config.xml"
[xml]$xml = Get-Content $ConfigXmlPath -Encoding UTF8
$widget = $xml.widget
$widget.SetAttribute("version", "1.0.0")
if ($widget.description) { $widget.description = "App movil TiendaTech - Programacion de Componentes" }
if ($widget.author) {
    $widget.author.SetAttribute("email", "edwincondon@gmail.com")
    $widget.author.'#text' = "Edwin"
}

if (-not ($widget.SelectNodes("allow-navigation") | Where-Object { $_.href -eq "*" })) {
    $navNode = $xml.CreateElement("allow-navigation", $widget.NamespaceURI)
    $navNode.SetAttribute("href", "*")
    $widget.AppendChild($navNode) | Out-Null
}
foreach ($pref in @(
    @{ name = "AutoHideSplashScreen"; value = "true" },
    @{ name = "SplashScreenDelay"; value = "800" }
)) {
    if (-not ($widget.SelectNodes("preference") | Where-Object { $_.name -eq $pref.name })) {
        $prefNode = $xml.CreateElement("preference", $widget.NamespaceURI)
        $prefNode.SetAttribute("name", $pref.name)
        $prefNode.SetAttribute("value", $pref.value)
        $widget.AppendChild($prefNode) | Out-Null
    }
}
$xml.Save($ConfigXmlPath)

# Copiar compilado web hacia www/ e inyectar cordova.js
$WwwDir = Join-Path $CordovaDir "www"
if (Test-Path $WwwDir) { Remove-Item -Recurse -Force "$WwwDir\*" }
else { New-Item -ItemType Directory -Path $WwwDir | Out-Null }
Copy-Item -Recurse -Force "$DistDir\*" $WwwDir

$WwwIndex = Join-Path $WwwDir "index.html"
$IndexHtml = Get-Content $WwwIndex -Raw -Encoding UTF8
if ($IndexHtml -notmatch "cordova\.js") {
    $IndexHtml = $IndexHtml -replace "</body>", "    <script src=`"cordova.js`"></script>`r`n  </body>"
    Set-Content -Path $WwwIndex -Value $IndexHtml -Encoding UTF8
}

Push-Location $CordovaDir
try {
    if (-not (Test-Path (Join-Path $CordovaDir "platforms\android"))) {
        cordova platform add android --nosave
    }
    cordova build android --debug
    cordova build android --release '--' --packageType=apk
} finally {
    Pop-Location
}

New-Item -ItemType Directory -Force -Path $ApkOutDir, $SigningDir | Out-Null

$DebugApkSrc   = Join-Path $CordovaDir "platforms\android\app\build\outputs\apk\debug\app-debug.apk"
$ReleaseApkSrc = Join-Path $CordovaDir "platforms\android\app\build\outputs\apk\release\app-release-unsigned.apk"

if (-not (Test-Path $Keystore)) {
    & "$env:JAVA_HOME\bin\keytool.exe" -genkeypair -v `
        -keystore $Keystore `
        -alias $KeyAlias `
        -keyalg RSA `
        -keysize 2048 `
        -validity 10000 `
        -storepass $StorePass `
        -keypass $StorePass `
        -dname "CN=Edwin, O=IPLACEX, L=Santiago, S=RM, C=CL"
}

$AlignedApk = Join-Path $ApkOutDir "app-release-aligned.apk"
$SignedApk  = Join-Path $ApkOutDir "app-release-signed.apk"

if (Test-Path $DebugApkSrc) {
    Copy-Item -Force $DebugApkSrc (Join-Path $ApkOutDir "app-debug.apk")
}

& "$($LatestBuildTools.FullName)\zipalign.exe" -f -v 4 $ReleaseApkSrc $AlignedApk | Out-Null
& "$($LatestBuildTools.FullName)\apksigner.bat" sign `
    --ks $Keystore `
    --ks-key-alias $KeyAlias `
    --ks-pass "pass:$StorePass" `
    --key-pass "pass:$StorePass" `
    --out $SignedApk `
    $AlignedApk

Remove-Item -Force $AlignedApk -ErrorAction SilentlyContinue
Remove-Item -Force "$SignedApk.idsig" -ErrorAction SilentlyContinue

& "$($LatestBuildTools.FullName)\apksigner.bat" verify --verbose --print-certs $SignedApk
