# Manual AWS Deployment Guide for Your EC2 Instance

## Your EC2 Details:
- **Host**: ec2-13-233-129-111.ap-south-1.compute.amazonaws.com
- **User**: ec2-user
- **PEM File**: ~/Downloads/rx.pem
- **Region**: ap-south-1 (Mumbai)

## Quick Deployment Steps:

### Option 1: Automated Deployment (Recommended)
```bash
# Run the automated deployment script
./deploy-to-aws.sh
```

### Option 2: Manual Deployment

#### Step 1: Upload Code
```bash
# Compress your project
tar -czf cortex-ai.tar.gz --exclude=node_modules --exclude=__pycache__ --exclude=.git .

# Upload to EC2
scp -i ~/Downloads/rx.pem cortex-ai.tar.gz ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com:/home/ec2-user/
```

#### Step 2: SSH and Setup
```bash
# SSH into your EC2 instance
ssh -i ~/Downloads/rx.pem ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com

# Extract project
cd /home/ec2-user
tar -xzf cortex-ai.tar.gz
rm cortex-ai.tar.gz

# Update system
sudo yum update -y

# Install Node.js 18
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install Python 3 and pip
sudo yum install -y python3 python3-pip

# Install PM2 globally
sudo npm install -g pm2 serve

# Install Python dependencies
cd /home/ec2-user/cortex-ai/backend
pip3 install -r requirements.txt

# Install Node.js dependencies
cd /home/ec2-user/cortex-ai/frontend
npm install

# Build frontend
npm run build:prod

# Create logs directory
mkdir -p /home/ec2-user/logs

# Configure environment
cd /home/ec2-user/cortex-ai/backend
cp production.env .env

# Start services
pm2 start ecosystem.config.js
cd /home/ec2-user/cortex-ai/frontend
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save
pm2 startup
```

## Access Your Application:

After deployment, your application will be available at:

- **Frontend**: http://13.233.129.111:4001
- **Backend API**: http://13.233.129.111:8001
- **Admin Panel**: http://13.233.129.111:4001/admin

## Security Group Configuration:

Make sure your EC2 security group allows inbound traffic on:
- **Port 22**: SSH access
- **Port 4001**: Frontend application
- **Port 8001**: Backend API

## Monitoring Commands:

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs cortex-ai-backend
pm2 logs cortex-ai-frontend

# Restart services
pm2 restart all

# Check system resources
htop
```

## Troubleshooting:

### If services don't start:
```bash
# Check PM2 logs
pm2 logs

# Check if ports are listening
sudo netstat -tlnp | grep 4001
sudo netstat -tlnp | grep 8001
```

### If you need to update the application:
```bash
# Pull latest changes (if using git)
cd /home/ec2-user/cortex-ai
git pull origin main

# Rebuild frontend
cd frontend
npm run build:prod

# Restart services
pm2 restart all
```

## Environment Variables to Update:

Edit `/home/ec2-user/cortex-ai/backend/.env` and update:
- `SECRET_KEY`: Generate a strong secret key
- `RAZORPAY_KEY_ID`: Your actual Razorpay key
- `RAZORPAY_KEY_SECRET`: Your actual Razorpay secret
- `ALLOWED_ORIGINS`: Add your domain when you have one

Your Cortex AI Technologies application should now be running on AWS! 🚀
