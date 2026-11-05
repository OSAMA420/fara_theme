<#
.SYNOPSIS
    Starts a LOCAL preview of the theme. Nothing goes to the live store or GitHub.

.DESCRIPTION
    1. Pulls the latest commits from GitHub (so you start from current code).
    2. Pulls theme-editor files (settings_data.json, templates/*.json) from the
       LIVE theme, so the local preview looks like the real site.
       Skipped if you have uncommitted edits in those files.
    3. Runs `shopify theme dev`: a hot-reload preview at http://127.0.0.1:9292
       backed by a private development theme. Every save shows up instantly.

    When the preview looks right, ship it with:
        .\deploy.ps1 -Message "what changed"

.PARAMETER NoSync
    Skip steps 1 and 2 and just start the preview.

.EXAMPLE
    .\dev.ps1
#>
param(
    [switch]$NoSync
)

$ErrorActionPreference = 'Stop'

$Store     = 'faralondon.myshopify.com'
$LiveTheme = '144548528304'
$Branch    = 'main'

$MerchantOnly = @(
    'config/settings_data.json',
    'templates/*.json',
    'templates/customers/*.json'
)

Set-Location $PSScriptRoot

if (-not $NoSync) {
    Write-Host "==> Pulling latest code from GitHub" -ForegroundColor Cyan
    $dirty = git status --porcelain
    if ($dirty) {
        Write-Host "  You have uncommitted local changes - skipping git pull." -ForegroundColor Yellow
    } else {
        git pull --rebase origin $Branch
        if (-not $?) { Write-Host "git pull failed." -ForegroundColor Red; exit 1 }
    }

    Write-Host "==> Pulling theme-editor files from the LIVE theme" -ForegroundColor Cyan
    $merchantDirty = git status --porcelain -- config/settings_data.json templates
    if ($merchantDirty) {
        Write-Host "  Local edits in config/templates - not overwriting them:" -ForegroundColor Yellow
        Write-Host $merchantDirty
    } else {
        $pullArgs = @('theme', 'pull', "--store=$Store", "--theme=$LiveTheme", '--nodelete')
        foreach ($f in $MerchantOnly) { $pullArgs += '--only'; $pullArgs += $f }
        & shopify @pullArgs
        if (-not $?) { Write-Host "shopify theme pull failed." -ForegroundColor Red; exit 1 }
    }
}

Write-Host ""
Write-Host "==> Starting local preview (Ctrl+C to stop)" -ForegroundColor Cyan
Write-Host "    Local URL : http://127.0.0.1:9292" -ForegroundColor Green
Write-Host "    Live store is NOT touched. Ship later with .\deploy.ps1" -ForegroundColor Green
Write-Host ""

shopify theme dev --store=$Store
