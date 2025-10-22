# Azure Backend Deployment Script for Cortex AI
# Run this from the project root directory

Write-Host "🚀 Starting Azure Backend Deployment..." -ForegroundColor Green

# Configuration
$RESOURCE_GROUP = "arisks-rg"
$APP_SERVICE_PLAN = "arisks-plan"
$WEB_APP_NAME = "arisks-backend"
$LOCATION = "Central India"
$RUNTIME = "PYTHON:3.10"

# Check if Azure CLI is installed
if (!(Get-Command az -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Azure CLI not found. Please install Azure CLI first." -ForegroundColor Red
    exit 1
}

# Login check
Write-Host "🔐 Checking Azure login status..." -ForegroundColor Yellow
$loginStatus = az account show 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "🔑 Please login to Azure..." -ForegroundColor Yellow
    az login
}

# Create resource group
Write-Host "📦 Creating resource group: $RESOURCE_GROUP" -ForegroundColor Yellow
az group create --name $RESOURCE_GROUP --location "$LOCATION"

# Create App Service Plan
Write-Host "📋 Creating App Service Plan: $APP_SERVICE_PLAN" -ForegroundColor Yellow
az appservice plan create --resource-group $RESOURCE_GROUP --name $APP_SERVICE_PLAN --sku B1 --is-linux

# Create Web App
Write-Host "🌐 Creating Web App: $WEB_APP_NAME" -ForegroundColor Yellow
az webapp create --resource-group $RESOURCE_GROUP --plan $APP_SERVICE_PLAN --name $WEB_APP_NAME --runtime $RUNTIME

# Configure app settings
Write-Host "⚙️ Configuring app settings..." -ForegroundColor Yellow
az webapp config appsettings set --resource-group $RESOURCE_GROUP --name $WEB_APP_NAME --settings `
    SCM_DO_BUILD_DURING_DEPLOYMENT=true `
    WEBSITES_PORT=8001 `
    PORT=8001 `
    ENVIRONMENT=production `
    MONGODB_URL="mongodb+srv://vinay:vinay12345@cluster0.ldhk4dc.mongodb.net/" `
    DATABASE_NAME="cortex_ai" `
    RAZORPAY_KEY_ID="rzp_test_1234567890" `
    RAZORPAY_KEY_SECRET="test_secret_key" `
    ALLOWED_ORIGINS="*" `
    SECRET_KEY="your-production-secret-key-change-this"

# Set startup command
Write-Host "🚀 Setting startup command..." -ForegroundColor Yellow
az webapp config set --resource-group $RESOURCE_GROUP --name $WEB_APP_NAME --startup-file "gunicorn -k uvicorn.workers.UvicornWorker server:app --bind 0.0.0.0:`$PORT --timeout 120"

# Create requirements.txt for Azure
Write-Host "📝 Creating Azure requirements.txt..." -ForegroundColor Yellow
$requirements = @"
fastapi==0.104.1
uvicorn[standard]==0.24.0
gunicorn==21.2.0
motor==3.3.2
python-dotenv==1.0.0
python-multipart==0.0.6
bcrypt==4.1.2
pydantic==2.5.0
starlette==0.27.0
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
razorpay==1.3.0
Pillow==10.1.0
aiofiles==23.2.1
"@
$requirements | Out-File -FilePath "backend/requirements.txt" -Encoding UTF8

# Deploy backend
Write-Host "📦 Deploying backend code..." -ForegroundColor Yellow
cd backend
Compress-Archive -Path * -DestinationPath ../backend-deploy.zip -Force
cd ..
az webapp deployment source config-zip --resource-group $RESOURCE_GROUP --name $WEB_APP_NAME --src backend-deploy.zip

# Get deployment URL
$backendUrl = az webapp show --resource-group $RESOURCE_GROUP --name $WEB_APP_NAME --query defaultHostName --output tsv
Write-Host "✅ Backend deployed successfully!" -ForegroundColor Green
Write-Host "🌐 Backend URL: https://$backendUrl" -ForegroundColor Cyan
Write-Host "🔍 Health check: https://$backendUrl/" -ForegroundColor Cyan

# Cleanup
Remove-Item backend-deploy.zip -Force

Write-Host "🎉 Azure Backend Deployment Complete!" -ForegroundColor Green
