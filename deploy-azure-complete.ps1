# Azure Complete Deployment Script
# Run this from project root

Write-Host "🚀 Azure Complete Deployment Starting..." -ForegroundColor Green

# Prereqs
az login
az account set --subscription "<YOUR_SUBSCRIPTION_ID>"

# Backend
az group create -n arisks-rg -l "Central India"
az appservice plan create -g arisks-rg -n arisks-plan --sku B1 --is-linux
az webapp create -g arisks-rg -p arisks-plan -n arisks-backend --runtime "PYTHON:3.10"

az webapp config appsettings set -g arisks-rg -n arisks-backend --settings `
  SCM_DO_BUILD_DURING_DEPLOYMENT=true `
  WEBSITES_PORT=8001 `
  PORT=8001 `
  ENVIRONMENT=production `
  MONGODB_URL="mongodb+srv://vinay:vinay12345@cluster0.ldhk4dc.mongodb.net/" `
  DATABASE_NAME="cortex_ai" `
  RAZORPAY_KEY_ID="rzp_test_1234567890" `
  RAZORPAY_KEY_SECRET="test_secret_key" `
  ALLOWED_ORIGINS="*"

az webapp config set -g arisks-rg -n arisks-backend --startup-file "gunicorn -k uvicorn.workers.UvicornWorker server:app --bind 0.0.0.0:`$PORT --timeout 120"

# Deploy backend
cd backend
Compress-Archive -Path * -DestinationPath ../backend.zip -Force
cd ..
az webapp deployment source config-zip -g arisks-rg -n arisks-backend --src backend.zip

# Frontend
cd frontend
npm ci
npm run build
cd ..

az staticwebapp create -n arisks-frontend -g arisks-rg -s . --source . --location "Central India" --app-location "frontend" --output-location "frontend/build"

# Get URLs
$backend = az webapp show -g arisks-rg -n arisks-backend --query defaultHostName -o tsv
$frontend = az staticwebapp show -n arisks-frontend -g arisks-rg --query defaultHostName -o tsv

Write-Host "✅ DEPLOYED!" -ForegroundColor Green
Write-Host "Backend: https://$backend" -ForegroundColor Cyan
Write-Host "Frontend: https://$frontend" -ForegroundColor Cyan

# Cleanup
Remove-Item backend.zip -Force
