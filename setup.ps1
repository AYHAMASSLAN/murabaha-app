<#
.SYNOPSIS
  Setup script for MurabahaApp (Expo SDK 56 + TypeScript).
.DESCRIPTION
  Clears previous installs, forces npm to use the official registry, updates Babel compatibility packages,
  installs Expo dependencies, and installs the requested app libraries.
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Push-Location $root

Write-Host "MurabahaApp setup starting in: $root" -ForegroundColor Cyan

$cleanupPaths = @(
    'node_modules',
    'package-lock.json',
    'npm-shrinkwrap.json',
    'yarn.lock',
    'pnpm-lock.yaml'
)

foreach ($path in $cleanupPaths) {
    if (Test-Path $path) {
        Write-Host "Removing $path..." -ForegroundColor Yellow
        Remove-Item $path -Recurse -Force -ErrorAction Stop
    }
}

Write-Host "Configuring npm registry and clearing cache..." -ForegroundColor Cyan
npm config set registry "https://registry.npmjs.org/" | Out-Null
npm cache clean --force | Out-Null

Write-Host "Installing base project dependencies..." -ForegroundColor Cyan
npm install --legacy-peer-deps --no-audit

Write-Host "Installing Babel compatibility packages..." -ForegroundColor Cyan
npm install --save-dev @babel/core@7.22.20 @babel/code-frame@7.29.7 @babel/helper-validator-identifier@7.22.5 --legacy-peer-deps --no-audit

Write-Host "Installing Expo-compatible native libraries..." -ForegroundColor Cyan
npx expo install expo-camera expo-image-picker @expo/vector-icons react-native-reanimated react-native-safe-area-context react-native-screens react-native-gesture-handler @react-native-community/slider

Write-Host "Installing requested app libraries..." -ForegroundColor Cyan
npm install expo-router@56.2.11 @supabase/supabase-js react-native-mmkv --legacy-peer-deps --no-audit

Write-Host "Setup complete." -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Green
Write-Host "  1. npx expo start" -ForegroundColor Green
Write-Host "  2. Open App.tsx and start building your screens." -ForegroundColor Green

Pop-Location
