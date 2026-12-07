# 12.12 landing page ko sirf PREVIEW theme par bhejta hai. Live theme ko nahi chhota.
# Chalane ka tareeqa (theme folder se):  .\landing-1212\push-preview.ps1
# --nodelete zaroori hai: iske baghair preview theme ki baqi saari files delete ho jayengi.
shopify theme push --path $PSScriptRoot --theme 150977347760 --nodelete --ignore "prototype/*" --ignore "*.ps1" --ignore "*.md"
Write-Host "Preview: https://faralondon.com/pages/locate-us?view=landing-1212&preview_theme_id=150977347760"
