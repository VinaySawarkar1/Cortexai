#!/bin/bash

# Local Deployment Script for Cortex AI Technologies
# This script uploads and deploys the application to AWS EC2

echo "🚀 Starting deployment to AWS EC2..."

# Configuration
EC2_HOST="ec2-13-233-129-111.ap-south-1.compute.amazonaws.com"
EC2_USER="ec2-user"
PEM_FILE="$HOME/Downloads/rx.pem"
LOCAL_PROJECT_DIR="E:/Arisks"
REMOTE_DIR="/home/ec2-user/cortex-ai"

# Check if PEM file exists
if [ ! -f "$PEM_FILE" ]; then
    echo "❌ PEM file not found at: $PEM_FILE"
    echo "Please make sure rx.pem is in your Downloads folder"
    exit 1
fi

# Set proper permissions for PEM file
chmod 400 "$PEM_FILE"

echo "📦 Creating deployment package..."

# Create a temporary directory for packaging
TEMP_DIR=$(mktemp -d)
cd "$TEMP_DIR"

# Copy project files (excluding unnecessary files)
echo "📁 Copying project files..."
cp -r "$LOCAL_PROJECT_DIR" ./cortex-ai

# Remove unnecessary files
cd cortex-ai
rm -rf node_modules
rm -rf __pycache__
rm -rf .git
rm -rf backend/__pycache__
rm -rf frontend/node_modules
rm -rf frontend/build

echo "📦 Compressing project..."
cd ..
tar -czf cortex-ai.tar.gz cortex-ai

echo "🚀 Uploading to EC2..."

# Upload the compressed file
scp -i "$PEM_FILE" cortex-ai.tar.gz "$EC2_USER@$EC2_HOST:/home/$EC2_USER/"

echo "🔧 Setting up on EC2..."

# SSH into EC2 and run setup commands
ssh -i "$PEM_FILE" "$EC2_USER@$EC2_HOST" << 'EOF'
    echo "📦 Extracting project..."
    cd /home/ec2-user
    tar -xzf cortex-ai.tar.gz
    rm cortex-ai.tar.gz
    
    echo "📦 Updating system packages..."
    sudo yum update -y
    
    echo "📦 Installing Node.js..."
    curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
    sudo yum install -y nodejs
    
    echo "📦 Installing Python 3 and pip..."
    sudo yum install -y python3 python3-pip
    
    echo "📦 Installing PM2 globally..."
    sudo npm install -g pm2 serve
    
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
    
    echo "🚀 Starting services with PM2..."
    pm2 start ecosystem.config.js
    
    cd /home/ec2-user/cortex-ai/frontend
    pm2 start ecosystem.config.js
    
    echo "💾 Saving PM2 configuration..."
    pm2 save
    pm2 startup
    
    echo "✅ Deployment completed!"
    echo "📊 PM2 Status:"
    pm2 status
    
    echo "🌐 Your application is running on:"
    echo "   Frontend: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):4001"
    echo "   Backend: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):8001"
EOF

# Clean up
rm -rf "$TEMP_DIR"

echo "🎉 Deployment completed successfully!"
echo ""
echo "🌐 Access your application:"
echo "   Frontend: http://13.233.129.111:4001"
echo "   Backend API: http://13.233.129.111:8001"
echo "   Admin Panel: http://13.233.129.111:4001/admin"
echo ""
echo "📊 To check status, SSH into your server and run:"
echo "   ssh -i ~/Downloads/rx.pem ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com"
echo "   pm2 status"
echo ""
echo "📝 To view logs:"
echo "   pm2 logs cortex-ai-backend"
echo "   pm2 logs cortex-ai-frontend"
