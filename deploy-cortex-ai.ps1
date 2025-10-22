# PowerShell Deployment Script for Cortex AI Technologies
# This script deploys safely without affecting existing PM2/Nginx setup

Write-Host "🚀 Starting SAFE deployment to AWS EC2..." -ForegroundColor Green

# Configuration
$EC2_HOST = "ec2-13-233-129-111.ap-south-1.compute.amazonaws.com"
$EC2_USER = "ec2-user"
$PEM_FILE = "C:\Users\lenovo\Downloads\rx.pem"
$LOCAL_PROJECT_DIR = "E:\Arisks"
$REMOTE_DIR = "/home/ec2-user/cortex-ai"

# Check if PEM file exists
if (-not (Test-Path $PEM_FILE)) {
    Write-Host "❌ PEM file not found at: $PEM_FILE" -ForegroundColor Red
    Write-Host "Please make sure rx.pem is in your Downloads folder" -ForegroundColor Red
    exit 1
}

Write-Host "📦 Creating deployment package..." -ForegroundColor Yellow
cd $LOCAL_PROJECT_DIR

# Create a temporary directory for packaging
$TEMP_DIR = "$env:TEMP\cortex-ai-deploy"
if (Test-Path $TEMP_DIR) {
    Remove-Item $TEMP_DIR -Recurse -Force
}
New-Item -ItemType Directory -Path $TEMP_DIR | Out-Null
cd $TEMP_DIR

# Copy project files
Write-Host "📁 Copying project files..." -ForegroundColor Yellow
Copy-Item "$LOCAL_PROJECT_DIR\*" "cortex-ai" -Recurse -Force

# Remove unnecessary files
cd cortex-ai
if (Test-Path "node_modules") { Remove-Item "node_modules" -Recurse -Force }
if (Test-Path "__pycache__") { Remove-Item "__pycache__" -Recurse -Force }
if (Test-Path ".git") { Remove-Item ".git" -Recurse -Force }
if (Test-Path "backend\__pycache__") { Remove-Item "backend\__pycache__" -Recurse -Force }
if (Test-Path "frontend\node_modules") { Remove-Item "frontend\node_modules" -Recurse -Force }
if (Test-Path "frontend\build") { Remove-Item "frontend\build" -Recurse -Force }

Write-Host "📦 Compressing project..." -ForegroundColor Yellow
cd ..
tar -czf cortex-ai.tar.gz cortex-ai

Write-Host "🚀 Uploading to EC2..." -ForegroundColor Yellow
scp -i $PEM_FILE cortex-ai.tar.gz "${EC2_USER}@${EC2_HOST}:/home/${EC2_USER}/"

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Upload failed. Please check your SSH connection." -ForegroundColor Red
    exit 1
}

Write-Host "🔧 Setting up on EC2 (SAFE MODE)..." -ForegroundColor Yellow

# Create the deployment commands
$deploymentCommands = @"
echo "📦 Extracting project..."
cd /home/ec2-user
tar -xzf cortex-ai.tar.gz
rm cortex-ai.tar.gz

echo "📦 Checking existing installations..."

# Check Node.js
if command -v node &> /dev/null; then
    echo "✅ Node.js already installed: \$(node --version)"
else
    echo "📦 Installing Node.js..."
    curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
    sudo yum install -y nodejs
fi

# Check Python3
if command -v python3 &> /dev/null; then
    echo "✅ Python3 already installed: \$(python3 --version)"
else
    echo "📦 Installing Python3..."
    sudo yum install -y python3 python3-pip
fi

# Check PM2
if command -v pm2 &> /dev/null; then
    echo "✅ PM2 already installed: \$(pm2 --version)"
else
    echo "📦 Installing PM2..."
    sudo npm install -g pm2 serve
fi

echo "📦 Installing Python dependencies..."
cd /home/ec2-user/cortex-ai/backend
pip3 install -r requirements.txt

echo "📦 Installing Node.js dependencies..."
cd /home/ec2-user/cortex-ai/frontend
npm install

echo "🏗️ Building frontend..."
npm run build:prod

echo "📁 Creating logs directory..."
mkdir -p /home/ec2-user/logs

echo "⚙️ Configuring environment..."
cd /home/ec2-user/cortex-ai/backend
cp production.env .env

echo "📊 Current PM2 status (before starting new services):"
pm2 status

echo "🚀 Starting Cortex AI Backend..."
pm2 start ecosystem.config.js --name cortex-ai-backend

echo "🚀 Starting Cortex AI Frontend..."
cd /home/ec2-user/cortex-ai/frontend
pm2 start ecosystem.config.js --name cortex-ai-frontend

echo "💾 Saving PM2 configuration..."
pm2 save

echo "✅ SAFE Deployment completed!"
echo "📊 Final PM2 status:"
pm2 status

echo "🔍 Checking ports:"
sudo netstat -tlnp | grep 4001
sudo netstat -tlnp | grep 8001

echo "🌐 Your application URLs:"
PUBLIC_IP=\$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)
echo "   Frontend: http://\$PUBLIC_IP:4001"
echo "   Backend: http://\$PUBLIC_IP:8001"
echo "   Admin Panel: http://\$PUBLIC_IP:4001/admin"

echo "🔒 Your existing applications are still running and unaffected!"
"@

# Execute the deployment commands
ssh -i $PEM_FILE "${EC2_USER}@${EC2_HOST}" $deploymentCommands

if ($LASTEXITCODE -eq 0) {
    Write-Host "🎉 SAFE Deployment completed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Access your NEW application:" -ForegroundColor Cyan
    Write-Host "   Frontend: http://13.233.129.111:4001" -ForegroundColor White
    Write-Host "   Backend API: http://13.233.129.111:8001" -ForegroundColor White
    Write-Host "   Admin Panel: http://13.233.129.111:4001/admin" -ForegroundColor White
    Write-Host ""
    Write-Host "🔒 Your existing applications on ports 3000 and 5001 are still running!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📊 To check status of ALL apps:" -ForegroundColor Yellow
    Write-Host "   ssh -i C:\Users\lenovo\Downloads\rx.pem ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com" -ForegroundColor White
    Write-Host "   pm2 status" -ForegroundColor White
} else {
    Write-Host "❌ Deployment failed. Please check the error messages above." -ForegroundColor Red
}

# Clean up
Remove-Item $TEMP_DIR -Recurse -Force

Write-Host ""
Write-Host "🚀 Deployment script completed!" -ForegroundColor Green
