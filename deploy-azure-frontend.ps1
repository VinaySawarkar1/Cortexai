# Azure Frontend Deployment Script for Cortex AI
# Run this from the project root directory

Write-Host "🚀 Starting Azure Frontend Deployment..." -ForegroundColor Green

# Configuration
$RESOURCE_GROUP = "arisks-rg"
$STATIC_WEB_APP_NAME = "arisks-frontend"
$LOCATION = "Central India"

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

# Build frontend
Write-Host "🔨 Building frontend..." -ForegroundColor Yellow
cd frontend

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm ci

# Update API configuration for Azure
Write-Host "⚙️ Updating API configuration..." -ForegroundColor Yellow
$apiConfig = @"
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://arisks-backend.azurewebsites.net' 
  : 'http://localhost:8001';

export default {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};
"@
$apiConfig | Out-File -FilePath "src/config/api.js" -Encoding UTF8

# Build the application
Write-Host "🏗️ Building React application..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed. Please check the errors above." -ForegroundColor Red
    exit 1
}

cd ..

# Create Static Web App
Write-Host "🌐 Creating Azure Static Web App..." -ForegroundColor Yellow
az staticwebapp create --name $STATIC_WEB_APP_NAME --resource-group $RESOURCE_GROUP --location "$LOCATION" --source . --app-location "frontend" --output-location "frontend/build"

# Deploy to Static Web App
Write-Host "📦 Deploying to Static Web App..." -ForegroundColor Yellow
az staticwebapp upload --name $STATIC_WEB_APP_NAME --resource-group $RESOURCE_GROUP --source "frontend/build"

# Get deployment URL
$frontendUrl = az staticwebapp show --name $STATIC_WEB_APP_NAME --resource-group $RESOURCE_GROUP --query defaultHostName --output tsv
Write-Host "✅ Frontend deployed successfully!" -ForegroundColor Green
Write-Host "🌐 Frontend URL: https://$frontendUrl" -ForegroundColor Cyan

Write-Host "🎉 Azure Frontend Deployment Complete!" -ForegroundColor Green
Write-Host "🔗 Your application is now live at: https://$frontendUrl" -ForegroundColor Cyan
