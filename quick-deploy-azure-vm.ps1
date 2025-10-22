# Quick Azure VM Deployment
# Simple script to upload and start the website

$VM_IP = "40.81.244.163"
$VM_USER = "cortexai"

Write-Host "🚀 Quick Azure VM Deployment" -ForegroundColor Green

# Test SSH connection
Write-Host "Testing SSH connection..." -ForegroundColor Yellow
ssh -o ConnectTimeout=10 ${VM_USER}@${VM_IP} "echo 'Connected successfully'"

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ SSH connection failed. Please check your SSH key setup." -ForegroundColor Red
    exit 1
}

# Create deployment directory
Write-Host "Creating deployment directory..." -ForegroundColor Yellow
ssh ${VM_USER}@${VM_IP} "mkdir -p /home/${VM_USER}/cortex-ai"

# Upload files
Write-Host "Uploading project files..." -ForegroundColor Yellow
scp -r backend ${VM_USER}@${VM_IP}:/home/${VM_USER}/cortex-ai/
scp -r frontend ${VM_USER}@${VM_IP}:/home/${VM_USER}/cortex-ai/

# Create and run setup script
$setupScript = @"
#!/bin/bash
cd /home/$VM_USER/cortex-ai

# Install dependencies
sudo apt update
sudo apt install -y python3 python3-pip python3-venv nodejs npm nginx

# Setup backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Setup frontend  
cd ../frontend
npm install
npm run build

# Install PM2
sudo npm install -g pm2 serve

# Start backend
cd ../backend
source venv/bin/activate
pm2 start server.py --name backend --interpreter venv/bin/python --env PORT=8001

# Start frontend
cd ../frontend
pm2 start "serve -s build -l 3000" --name frontend

# Configure nginx
sudo tee /etc/nginx/sites-available/cortex-ai << 'EOF'
server {
    listen 80;
    server_name _;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
    }
    
    location /api/ {
        proxy_pass http://localhost:8001/api/;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/cortex-ai /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx

echo "✅ Setup complete!"
pm2 status
"@

echo $setupScript | ssh ${VM_USER}@${VM_IP} "cat > setup.sh && chmod +x setup.sh && ./setup.sh"

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "🌐 Website: http://$VM_IP" -ForegroundColor Cyan
