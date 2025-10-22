# Azure VM Deployment Script
# This script uploads the project to Azure VM and starts the website

param(
    [string]$VM_IP = "40.81.244.163",
    [string]$VM_USER = "cortexai",
    [string]$VM_PORT = "22"
)

Write-Host "🚀 Starting Azure VM Deployment..." -ForegroundColor Green
Write-Host "VM: $VM_USER@$VM_IP:$VM_PORT" -ForegroundColor Cyan

# Check if SSH is available
try {
    ssh -o ConnectTimeout=10 -o BatchMode=yes $VM_USER@$VM_IP "echo 'SSH connection successful'" 2>$null
    if ($LASTEXITCODE -ne 0) {
        throw "SSH connection failed"
    }
    Write-Host "✅ SSH connection verified" -ForegroundColor Green
} catch {
    Write-Host "❌ SSH connection failed. Please check:" -ForegroundColor Red
    Write-Host "  1. VM is running" -ForegroundColor Yellow
    Write-Host "  2. SSH key is configured" -ForegroundColor Yellow
    Write-Host "  3. Network security group allows SSH (port 22)" -ForegroundColor Yellow
    exit 1
}

# Create deployment directory on VM
Write-Host "📁 Creating deployment directory on VM..." -ForegroundColor Yellow
ssh $VM_USER@$VM_IP "mkdir -p /home/$VM_USER/cortex-ai-deployment"

# Upload project files
Write-Host "📤 Uploading project files..." -ForegroundColor Yellow

# Upload backend
Write-Host "  - Backend files..." -ForegroundColor Cyan
scp -r backend/* $VM_USER@$VM_IP:/home/$VM_USER/cortex-ai-deployment/backend/

# Upload frontend
Write-Host "  - Frontend files..." -ForegroundColor Cyan
scp -r frontend/* $VM_USER@$VM_IP:/home/$VM_USER/cortex-ai-deployment/frontend/

# Upload root files
Write-Host "  - Root configuration files..." -ForegroundColor Cyan
scp requirements.txt $VM_USER@$VM_IP:/home/$VM_USER/cortex-ai-deployment/ 2>$null
scp package.json $VM_USER@$VM_IP:/home/$VM_USER/cortex-ai-deployment/ 2>$null

# Create startup script on VM
Write-Host "🔧 Setting up VM environment..." -ForegroundColor Yellow

$startupScript = @"
#!/bin/bash
set -e

echo "🚀 Setting up Cortex AI Technologies on Azure VM..."

# Update system
sudo apt update

# Install Python 3.10 and pip
sudo apt install -y python3.10 python3.10-venv python3-pip

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Install nginx
sudo apt install -y nginx

# Create virtual environment for backend
cd /home/$VM_USER/cortex-ai-deployment/backend
python3.10 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Install frontend dependencies
cd /home/$VM_USER/cortex-ai-deployment/frontend
npm install

# Build frontend
npm run build

# Create PM2 ecosystem file
cat > /home/$VM_USER/cortex-ai-deployment/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [
    {
      name: 'cortex-ai-backend',
      script: 'server.py',
      cwd: '/home/$VM_USER/cortex-ai-deployment/backend',
      interpreter: '/home/$VM_USER/cortex-ai-deployment/backend/venv/bin/python',
      env: {
        PORT: 8001,
        MONGODB_URL: 'mongodb+srv://vinay:vinay12345@cluster0.ldhk4dc.mongodb.net/',
        DATABASE_NAME: 'cortex_ai',
        RAZORPAY_KEY_ID: 'rzp_test_1234567890',
        RAZORPAY_KEY_SECRET: 'test_secret_key',
        ALLOWED_ORIGINS: '*',
        ENVIRONMENT: 'production'
      },
      instances: 1,
      exec_mode: 'fork',
      watch: false,
      max_memory_restart: '1G',
      error_file: '/home/$VM_USER/logs/backend-error.log',
      out_file: '/home/$VM_USER/logs/backend-out.log',
      log_file: '/home/$VM_USER/logs/backend-combined.log',
      time: true
    },
    {
      name: 'cortex-ai-frontend',
      script: 'serve',
      args: '-s build -l 3000',
      cwd: '/home/$VM_USER/cortex-ai-deployment/frontend',
      env: {
        PORT: 3000,
        NODE_ENV: 'production'
      },
      instances: 1,
      exec_mode: 'fork',
      watch: false,
      max_memory_restart: '500M',
      error_file: '/home/$VM_USER/logs/frontend-error.log',
      out_file: '/home/$VM_USER/logs/frontend-out.log',
      log_file: '/home/$VM_USER/logs/frontend-combined.log',
      time: true
    }
  ]
};
EOF

# Install serve for frontend
npm install -g serve

# Create logs directory
mkdir -p /home/$VM_USER/logs

# Configure nginx
sudo tee /etc/nginx/sites-available/cortex-ai << 'EOF'
server {
    listen 80;
    server_name $VM_IP;

    # Frontend
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade `$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
        proxy_set_header X-Forwarded-For `$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto `$scheme;
        proxy_cache_bypass `$http_upgrade;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:8001/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade `$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
        proxy_set_header X-Forwarded-For `$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto `$scheme;
        proxy_cache_bypass `$http_upgrade;
    }

    # Uploads
    location /uploads/ {
        proxy_pass http://localhost:8001/uploads/;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
        proxy_set_header X-Forwarded-For `$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto `$scheme;
    }
}
EOF

# Enable the site
sudo ln -sf /etc/nginx/sites-available/cortex-ai /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test nginx configuration
sudo nginx -t

# Start services
echo "🔄 Starting services..."

# Start PM2 applications
cd /home/$VM_USER/cortex-ai-deployment
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
sudo env PATH=`$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u $VM_USER --hp /home/$VM_USER

# Restart nginx
sudo systemctl restart nginx
sudo systemctl enable nginx

# Show status
echo "✅ Deployment completed!"
echo "🌐 Website should be available at: http://$VM_IP"
echo "📊 PM2 Status:"
pm2 status
echo "🔧 Nginx Status:"
sudo systemctl status nginx --no-pager

echo "📝 Useful commands:"
echo "  - View logs: pm2 logs"
echo "  - Restart: pm2 restart all"
echo "  - Stop: pm2 stop all"
echo "  - Monitor: pm2 monit"
"@

# Upload and execute startup script
echo $startupScript | ssh $VM_USER@$VM_IP "cat > /home/$VM_USER/setup.sh && chmod +x /home/$VM_USER/setup.sh && /home/$VM_USER/setup.sh"

# Check deployment status
Write-Host "🔍 Checking deployment status..." -ForegroundColor Yellow
ssh $VM_USER@$VM_IP "pm2 status && echo '---' && curl -s http://localhost:8001/api/health || echo 'Backend not responding'"

Write-Host "✅ Deployment completed!" -ForegroundColor Green
Write-Host "🌐 Your website is now available at: http://$VM_IP" -ForegroundColor Cyan
Write-Host "📊 Backend API: http://$VM_IP/api/" -ForegroundColor Cyan
Write-Host "🔧 To manage services, SSH into the VM and use PM2 commands" -ForegroundColor Yellow
