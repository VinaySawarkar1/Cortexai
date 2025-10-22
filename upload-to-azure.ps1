# Upload Complete Application to Azure VM
Write-Host "🚀 Uploading Cortex AI Application to Azure VM..." -ForegroundColor Green

# Create zip files
Write-Host "📦 Creating zip files..." -ForegroundColor Yellow
Compress-Archive -Path "backend\*" -DestinationPath "backend.zip" -Force
Compress-Archive -Path "frontend\*" -DestinationPath "frontend.zip" -Force

# Upload files
Write-Host "📤 Uploading backend..." -ForegroundColor Yellow
scp backend.zip cortexai@40.81.244.163:/home/cortexai/

Write-Host "📤 Uploading frontend..." -ForegroundColor Yellow  
scp frontend.zip cortexai@40.81.244.163:/home/cortexai/

Write-Host "✅ Upload complete!" -ForegroundColor Green
Write-Host "🔗 Now connect to VM and extract files:" -ForegroundColor Cyan
Write-Host "ssh cortexai@40.81.244.163" -ForegroundColor White
