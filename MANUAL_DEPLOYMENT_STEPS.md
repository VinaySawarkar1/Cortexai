# MANUAL DEPLOYMENT STEPS FOR AZURE VM
# Run these commands one by one in your terminal

# 1. Connect to VM and create directory
ssh cortexai@40.81.244.163
# Password: Vinay@123456789
mkdir -p /home/cortexai/cortex-ai
exit

# 2. Upload backend files
scp -r backend/* cortexai@40.81.244.163:/home/cortexai/cortex-ai/backend/

# 3. Upload frontend files  
scp -r frontend/* cortexai@40.81.244.163:/home/cortexai/cortex-ai/frontend/

# 4. Connect and setup services
ssh cortexai@40.81.244.163
# Password: Vinay@123456789

# Run these commands on the VM:
cd /home/cortexai/cortex-ai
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

# Install PM2 and serve
sudo npm install -g pm2 serve

# Start backend
pm2 start ../backend/server.py --name backend --interpreter ../backend/venv/bin/python --env PORT=8001

# Start frontend
pm2 start 'serve -s build -l 3000' --name frontend

# Configure nginx
sudo tee /etc/nginx/sites-available/cortex-ai << 'EOF'
server {
    listen 80;
    server_name _;
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    location /api/ {
        proxy_pass http://localhost:8001/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
EOF

# Enable site
sudo ln -sf /etc/nginx/sites-available/cortex-ai /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx

# Check status
pm2 status
echo "✅ Deployment complete! Website: http://40.81.244.163"
