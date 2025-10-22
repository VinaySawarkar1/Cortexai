#!/bin/bash

# AWS Deployment Script for Cortex AI Technologies
# This script sets up the application on AWS EC2 t3.micro

echo "🚀 Starting AWS Deployment for Cortex AI Technologies..."

# Update system packages
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js 18.x
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Python 3.9+ and pip
echo "📦 Installing Python..."
sudo apt-get install -y python3 python3-pip python3-venv

# Install PM2 globally
echo "📦 Installing PM2..."
sudo npm install -g pm2 serve

# Install Nginx
echo "📦 Installing Nginx..."
sudo apt-get install -y nginx

# Create application directory
echo "📁 Creating application directory..."
sudo mkdir -p /home/ubuntu/cortex-ai
sudo chown ubuntu:ubuntu /home/ubuntu/cortex-ai

# Create logs directory
echo "📁 Creating logs directory..."
mkdir -p /home/ubuntu/logs

# Install Python dependencies
echo "📦 Installing Python dependencies..."
cd /home/ubuntu/cortex-ai/backend
pip3 install -r requirements.txt

# Install Node.js dependencies
echo "📦 Installing Node.js dependencies..."
cd /home/ubuntu/cortex-ai/frontend
npm install

# Build frontend for production
echo "🏗️ Building frontend..."
npm run build:prod

# Configure Nginx
echo "⚙️ Configuring Nginx..."
sudo tee /etc/nginx/sites-available/cortex-ai > /dev/null <<EOF
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;  # Replace with your domain

    # Frontend (React app)
    location / {
        proxy_pass http://localhost:4001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:8001/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Static files (uploads)
    location /uploads/ {
        proxy_pass http://localhost:8001/uploads/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Enable the site
sudo ln -sf /etc/nginx/sites-available/cortex-ai /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Start services with PM2
echo "🚀 Starting services with PM2..."
cd /home/ubuntu/cortex-ai/backend
pm2 start ecosystem.config.js

cd /home/ubuntu/cortex-ai/frontend
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save
pm2 startup

# Restart Nginx
sudo systemctl restart nginx
sudo systemctl enable nginx

# Configure firewall
echo "🔥 Configuring firewall..."
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable

echo "✅ Deployment completed successfully!"
echo "🌐 Your application should be accessible at: http://your-domain.com"
echo "📊 Check PM2 status with: pm2 status"
echo "📝 Check logs with: pm2 logs"
echo ""
echo "🔧 Next steps:"
echo "1. Update your domain DNS to point to this server"
echo "2. Configure SSL certificate with Let's Encrypt"
echo "3. Update production.env with your actual domain"
echo "4. Update frontend API configuration with your domain"
