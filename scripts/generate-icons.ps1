Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\WIN 10\.gemini\antigravity\brain\7817bb2e-fd5f-4592-ae1f-2329deaabfd5\.user_uploaded\media_1787259844433.png"
$pubDir = "c:\Users\WIN 10\Downloads\plantilla-de-marca-personal (1)\public"

$img = [System.Drawing.Image]::FromFile($srcPath)
Write-Host "Original image dimensions: $($img.Width) x $($img.Height)"

# 1. Create Favicon 32x32 / favicon.ico
$fav32 = New-Object System.Drawing.Bitmap(32, 32)
$g0 = [System.Drawing.Graphics]::FromImage($fav32)
$g0.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g0.Clear([System.Drawing.Color]::Black)
$g0.DrawImage($img, 0, 0, 32, 32)
$fav32.Save((Join-Path $pubDir "favicon.ico"), [System.Drawing.Imaging.ImageFormat]::Icon)
$g0.Dispose()
$fav32.Dispose()

# 2. Create Square Favicon (512x512)
$fav512 = New-Object System.Drawing.Bitmap(512, 512)
$g1 = [System.Drawing.Graphics]::FromImage($fav512)
$g1.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g1.Clear([System.Drawing.Color]::Black)
$g1.DrawImage($img, 0, 0, 512, 512)
$fav512.Save((Join-Path $pubDir "favicon.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g1.Dispose()
$fav512.Dispose()

# 3. Create Apple Touch Icon (180x180)
$apple = New-Object System.Drawing.Bitmap(180, 180)
$g2 = [System.Drawing.Graphics]::FromImage($apple)
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.Clear([System.Drawing.Color]::Black)
$g2.DrawImage($img, 0, 0, 180, 180)
$apple.Save((Join-Path $pubDir "apple-touch-icon.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g2.Dispose()
$apple.Dispose()

# 4. Create Open Graph Image (1200x630) for WhatsApp / Telegram / Social Link Preview
$og = New-Object System.Drawing.Bitmap(1200, 630)
$g3 = [System.Drawing.Graphics]::FromImage($og)
$g3.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g3.Clear([System.Drawing.Color]::FromArgb(255, 10, 10, 10))

# Centered logo
$targetHeight = 540
$targetWidth = 540
$posX = [int]((1200 - $targetWidth) / 2)
$posY = [int]((630 - $targetHeight) / 2)
$g3.DrawImage($img, $posX, $posY, $targetWidth, $targetHeight)

$og.Save((Join-Path $pubDir "og-image.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g3.Dispose()
$og.Dispose()

$img.Dispose()
Write-Host "Favicon, Apple Touch Icon, and Open Graph Image generated successfully!"
