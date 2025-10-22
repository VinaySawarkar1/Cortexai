# Quick Azure VM Deployment Script
$password = "Vinay@123456789"
$vm = "cortexai@40.81.244.163"

Write-Host "🚀 Deploying to Azure VM..." -ForegroundColor Green

# Create directory
Write-Host "Creating directory..." -ForegroundColor Yellow
$createDir = @"
mkdir -p /home/cortexai/cortex-ai
"@
echo $createDir | ssh -o StrictHostKeyChecking=no $vm

# Upload backend
Write-Host "Uploading backend..." -ForegroundColor Yellow
scp -o StrictHostKeyChecking=no -r backend/* $vm:/home/cortexai/cortex-ai/backend/

# Upload frontend  
Write-Host "Uploading frontend..." -ForegroundColor Yellow
scp -o StrictHostKeyChecking=no -r frontend/* $vm:/home/cortexai/cortex-ai/frontend/

# Setup and start services
Write-Host "Setting up services..." -ForegroundColor Yellow
$setupScript = @"
cd /home/cortexai/cortex-ai
sudo apt update
sudo apt install -y python3 python3-pip python3-venv nodejs npm nginx
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ../frontend
npm install
npm run build
sudo npm install -g pm2 serve
pm2 start ../backend/server.py --name backend --interpreter ../backend/venv/bin/python --env PORT=8001
pm2 start 'serve -s build -l 3000' --name frontend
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
sudo nginx -t
sudo systemctl restart nginx
pm2 status
echo "✅ Deployment complete!"
"@

echo $setupScript | ssh -o StrictHostKeyChecking=no $vm

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "🌐 Website: http://40.81.244.163" -ForegroundColor Cyan
