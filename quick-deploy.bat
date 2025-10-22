@echo off
echo Vinay@123456789 | ssh -o StrictHostKeyChecking=no cortexai@40.81.244.163 "mkdir -p /home/cortexai/cortex-ai"
echo Vinay@123456789 | scp -o StrictHostKeyChecking=no -r backend/* cortexai@40.81.244.163:/home/cortexai/cortex-ai/backend/
echo Vinay@123456789 | scp -o StrictHostKeyChecking=no -r frontend/* cortexai@40.81.244.163:/home/cortexai/cortex-ai/frontend/
echo Vinay@123456789 | ssh -o StrictHostKeyChecking=no cortexai@40.81.244.163 "cd /home/cortexai/cortex-ai && sudo apt update && sudo apt install -y python3 python3-pip python3-venv nodejs npm nginx && cd backend && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt && cd ../frontend && npm install && npm run build && sudo npm install -g pm2 serve && pm2 start ../backend/server.py --name backend --interpreter ../backend/venv/bin/python --env PORT=8001 && pm2 start 'serve -s build -l 3000' --name frontend && sudo tee /etc/nginx/sites-available/cortex-ai << 'EOF'
server {
    listen 80;
    server_name _;
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
    location /api/ {
        proxy_pass http://localhost:8001/api/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
}
EOF
sudo ln -sf /etc/nginx/sites-available/cortex-ai /etc/nginx/sites-enabled/ && sudo rm -f /etc/nginx/sites-enabled/default && sudo nginx -t && sudo systemctl restart nginx && pm2 status"
echo Deployment complete! Website available at http://40.81.244.163
