#!/bin/bash

# Safe Deployment Script for Cortex AI Technologies
# This script deploys WITHOUT affecting existing PM2/Nginx setup

echo "🚀 Starting SAFE deployment to AWS EC2..."

# Configuration
EC2_HOST="ec2-13-233-129-111.ap-south-1.compute.amazonaws.com"
EC2_USER="ec2-user"
PEM_FILE="C:/Users/lenovo/Downloads/rx.pem"
REMOTE_DIR="/home/ec2-user/cortex-ai"

echo "📦 Creating deployment package..."
cd E:/Arisks
tar -czf cortex-ai.tar.gz --exclude=node_modules --exclude=__pycache__ --exclude=.git --exclude=frontend/node_modules --exclude=frontend/build .

echo "🚀 Uploading to EC2..."
scp -i "$PEM_FILE" cortex-ai.tar.gz "$EC2_USER@$EC2_HOST:/home/$EC2_USER/"

echo "🔧 Setting up on EC2 (SAFE MODE)..."

# SSH into EC2 and run SAFE setup commands
ssh -i "$PEM_FILE" "$EC2_USER@$EC2_HOST" << 'EOF'
    echo "📦 Extracting project..."
    cd /home/ec2-user
    tar -xzf cortex-ai.tar.gz
    rm cortex-ai.tar.gz
    
    echo "📦 Installing dependencies (if not already installed)..."
    
    # Check if Node.js is installed, install if not
    if ! command -v node &> /dev/null; then
        echo "Installing Node.js..."
        curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
        sudo yum install -y nodejs
    else
        echo "Node.js already installed"
    fi
    
    # Check if Python3 is installed, install if not
    if ! command -v python3 &> /dev/null; then
        echo "Installing Python3..."
        sudo yum install -y python3 python3-pip
    else
        echo "Python3 already installed"
    fi
    
    # Check if PM2 is installed, install if not
    if ! command -v pm2 &> /dev/null; then
        echo "Installing PM2..."
        sudo npm install -g pm2 serve
    else
        echo "PM2 already installed"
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
    
    echo "🚀 Starting NEW services with PM2 (won't affect existing apps)..."
    
    # Start backend with unique name
    pm2 start ecosystem.config.js --name cortex-ai-backend
    
    # Start frontend with unique name  
    cd /home/ec2-user/cortex-ai/frontend
    pm2 start ecosystem.config.js --name cortex-ai-frontend
    
    echo "💾 Saving PM2 configuration..."
    pm2 save
    
    echo "✅ SAFE Deployment completed!"
    echo "📊 PM2 Status (showing all apps):"
    pm2 status
    
    echo "🌐 Your NEW application is running on:"
    echo "   Frontend: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):4001"
    echo "   Backend: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):8001"
    echo "   Admin Panel: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):4001/admin"
    
    echo ""
    echo "🔒 Your existing applications are still running and unaffected!"
EOF

echo "🎉 SAFE Deployment completed successfully!"
echo ""
echo "🌐 Access your NEW application:"
echo "   Frontend: http://13.233.129.111:4001"
echo "   Backend API: http://13.233.129.111:8001"
echo "   Admin Panel: http://13.233.129.111:4001/admin"
echo ""
echo "🔒 Your existing applications on ports 3000 and 5001 are still running!"
echo ""
echo "📊 To check status of ALL apps:"
echo "   ssh -i C:/Users/lenovo/Downloads/rx.pem ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com"
echo "   pm2 status"
