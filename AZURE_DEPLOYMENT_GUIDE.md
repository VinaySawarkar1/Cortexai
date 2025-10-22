# Azure Deployment Configuration Complete!

## Quick Deploy Commands:

### 1. Install Azure CLI & Login:
```bash
az login
az account set --subscription "<YOUR_SUBSCRIPTION_ID>"
```

### 2. Run Complete Deployment:
```powershell
.\deploy-azure-complete.ps1
```

### 3. Or Deploy Separately:
```powershell
# Backend only
.\deploy-azure-backend.ps1

# Frontend only  
.\deploy-azure-frontend.ps1
```

## What's Created:
- ✅ Resource Group: `arisks-rg`
- ✅ App Service Plan: `arisks-plan` (B1 Linux)
- ✅ Backend Web App: `arisks-backend` (Python 3.10)
- ✅ Frontend Static Web App: `arisks-frontend`
- ✅ Updated `database.py` to use environment variables
- ✅ Azure-optimized `requirements.txt`

## URLs After Deployment:
- Backend: `https://arisks-backend.azurewebsites.net`
- Frontend: `https://arisks-frontend.azurestaticapps.net`

## Environment Variables Set:
- MONGODB_URL (your existing Atlas)
- DATABASE_NAME=cortex_ai
- PORT=8001
- RAZORPAY keys
- CORS settings

Ready to deploy! Just run `.\deploy-azure-complete.ps1`
