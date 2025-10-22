# Quick Azure VM Deployment Script
Write-Host "🚀 Deploying Cortex AI to Azure VM..." -ForegroundColor Green

# Create a simple tar file
Write-Host "📦 Creating deployment package..." -ForegroundColor Yellow
tar -czf cortex-ai.tar.gz backend/ frontend/

# Upload to VM
Write-Host "📤 Uploading to Azure VM..." -ForegroundColor Yellow
scp cortex-ai.tar.gz cortexai@40.81.244.163:/home/cortexai/

Write-Host "✅ Upload complete!" -ForegroundColor Green
Write-Host "🔗 Connect to VM and extract:" -ForegroundColor Cyan
Write-Host "ssh cortexai@40.81.244.163" -ForegroundColor White
Write-Host "tar -xzf cortex-ai.tar.gz" -ForegroundColor White
Write-Host "cd backend && pip3 install -r requirements.txt" -ForegroundColor White
Write-Host "python3 server.py" -ForegroundColor White
