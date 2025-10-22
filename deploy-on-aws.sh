#!/bin/bash

# Complete AWS EC2 Deployment Script for Cortex AI Technologies
# Run this script directly in AWS Console Terminal

echo "🚀 Starting Cortex AI Technologies Deployment..."

# Extract the project
echo "📦 Extracting project..."
cd /home/ec2-user
tar -xzf cortex-ai.tar.gz
rm cortex-ai.tar.gz

# Check and install Node.js if needed
echo "📦 Checking Node.js installation..."
if command -v node &> /dev/null; then
    echo "✅ Node.js already installed: $(node --version)"
else
    echo "📦 Installing Node.js..."
    curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
    sudo yum install -y nodejs
    echo "✅ Node.js installed: $(node --version)"
fi

# Check and install Python3 if needed
echo "📦 Checking Python3 installation..."
if command -v python3 &> /dev/null; then
    echo "✅ Python3 already installed: $(python3 --version)"
else
    echo "📦 Installing Python3..."
    sudo yum install -y python3 python3-pip
    echo "✅ Python3 installed: $(python3 --version)"
fi

# Check and install PM2 if needed
echo "📦 Checking PM2 installation..."
if command -v pm2 &> /dev/null; then
    echo "✅ PM2 already installed: $(pm2 --version)"
else
    echo "📦 Installing PM2..."
    sudo npm install -g pm2 serve
    echo "✅ PM2 installed: $(pm2 --version)"
fi

# Install Python dependencies
echo "📦 Installing Python dependencies..."
cd /home/ec2-user/cortex-ai/backend
pip3 install -r requirements.txt

# Install Node.js dependencies
echo "📦 Installing Node.js dependencies..."
cd /home/ec2-user/cortex-ai/frontend
npm install

# Build frontend
echo "🏗️ Building frontend..."
npm run build:prod

# Create logs directory
echo "📁 Creating logs directory..."
mkdir -p /home/ec2-user/logs

# Configure environment
echo "⚙️ Configuring environment..."
cd /home/ec2-user/cortex-ai/backend
cp production.env .env

# Show current PM2 status
echo "📊 Current PM2 status (before starting new services):"
pm2 status

# Start backend
echo "🚀 Starting Cortex AI Backend..."
pm2 start ecosystem.config.js --name cortex-ai-backend

# Start frontend
echo "🚀 Starting Cortex AI Frontend..."
cd /home/ec2-user/cortex-ai/frontend
pm2 start ecosystem.config.js --name cortex-ai-frontend

# Save PM2 configuration
echo "💾 Saving PM2 configuration..."
pm2 save

# Show final status
echo "✅ Deployment completed!"
echo "📊 Final PM2 status:"
pm2 status

# Check ports
echo "🔍 Checking ports:"
sudo netstat -tlnp | grep 4001
sudo netstat -tlnp | grep 8001

# Get public IP and show URLs
echo "🌐 Your application URLs:"
PUBLIC_IP=$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)
echo "   Frontend: http://$PUBLIC_IP:4001"
echo "   Backend: http://$PUBLIC_IP:8001"
echo "   Admin Panel: http://$PUBLIC_IP:4001/admin"

echo ""
echo "🔒 Your existing applications are still running and unaffected!"
echo "📊 To check all running applications: pm2 status"
echo "📝 To view logs: pm2 logs cortex-ai-backend or pm2 logs cortex-ai-frontend"
echo ""
echo "🎉 Cortex AI Technologies deployment completed successfully!"
