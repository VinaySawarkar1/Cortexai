# AWS Deployment Guide for Cortex AI Technologies

## Prerequisites
- AWS EC2 t3.micro instance running Ubuntu 20.04+
- Domain name (optional but recommended)
- MongoDB Atlas account (already configured)

## Port Configuration
- **Frontend**: Port 4001 (to avoid conflict with your existing app on 3000)
- **Backend**: Port 8001 (to avoid conflict with your existing app on 5001)
- **Nginx**: Port 80 (HTTP) and 443 (HTTPS)

## Step 1: Upload Code to EC2

```bash
# On your local machine, compress the project
tar -czf cortex-ai.tar.gz --exclude=node_modules --exclude=__pycache__ --exclude=.git .

# Upload to EC2 (replace with your EC2 IP)
scp -i your-key.pem cortex-ai.tar.gz ubuntu@your-ec2-ip:/home/ubuntu/

# SSH into EC2
ssh -i your-key.pem ubuntu@your-ec2-ip

# Extract the code
cd /home/ubuntu
tar -xzf cortex-ai.tar.gz
mv cortex-ai/* /home/ubuntu/cortex-ai/
```

## Step 2: Run Deployment Script

```bash
# Make the script executable
chmod +x deploy-aws.sh

# Run the deployment script
./deploy-aws.sh
```

## Step 3: Configure Environment Variables

```bash
# Edit production environment file
nano /home/ubuntu/cortex-ai/backend/production.env

# Update with your actual values:
SECRET_KEY=your-super-secret-production-key-here
MONGODB_URL=mongodb+srv://vinay:vinay12345@cluster0.ldhk4dc.mongodb.net/
DATABASE_NAME=cortex_ai
PORT=8001
ENVIRONMENT=production
RAZORPAY_KEY_ID=your-actual-razorpay-key-id
RAZORPAY_KEY_SECRET=your-actual-razorpay-key-secret
ALLOWED_ORIGINS=https://your-domain.com,https://www.your-domain.com
```

## Step 4: Update Frontend API Configuration

```bash
# Edit API configuration
nano /home/ubuntu/cortex-ai/frontend/src/config/api.js

# Update production URL:
backendUrl: 'https://your-domain.com/api'
frontendUrl: 'https://your-domain.com'
```

## Step 5: Configure Domain (Optional)

```bash
# Edit Nginx configuration
sudo nano /etc/nginx/sites-available/cortex-ai

# Replace 'your-domain.com' with your actual domain
server_name your-actual-domain.com www.your-actual-domain.com;

# Test and reload Nginx
sudo nginx -t
sudo systemctl reload nginx
```

## Step 6: Setup SSL Certificate (Recommended)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Test auto-renewal
sudo certbot renew --dry-run
```

## Step 7: Restart Services

```bash
# Restart PM2 processes
pm2 restart all

# Check status
pm2 status

# Check logs
pm2 logs
```

## Step 8: Verify Deployment

1. **Check Backend**: `curl http://your-domain.com/api/health`
2. **Check Frontend**: Visit `http://your-domain.com` in browser
3. **Check Admin Panel**: Visit `http://your-domain.com/admin`
4. **Test API**: Try logging in and uploading images

## Monitoring Commands

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs cortex-ai-backend
pm2 logs cortex-ai-frontend

# Monitor system resources
htop

# Check Nginx status
sudo systemctl status nginx

# Check disk usage
df -h
```

## Troubleshooting

### Backend Issues
```bash
# Check backend logs
pm2 logs cortex-ai-backend

# Restart backend
pm2 restart cortex-ai-backend

# Check if port 8001 is listening
sudo netstat -tlnp | grep 8001
```

### Frontend Issues
```bash
# Check frontend logs
pm2 logs cortex-ai-frontend

# Restart frontend
pm2 restart cortex-ai-frontend

# Check if port 4001 is listening
sudo netstat -tlnp | grep 4001
```

### Database Issues
- Verify MongoDB Atlas connection string
- Check if IP is whitelisted in MongoDB Atlas
- Test connection: `python3 -c "import asyncio; from database import client; print(asyncio.run(client.admin.command('ping')))"`

## Security Considerations

1. **Firewall**: Only ports 22, 80, 443 are open
2. **Environment Variables**: Never commit production.env to git
3. **SSL**: Always use HTTPS in production
4. **Updates**: Regularly update system packages
5. **Backups**: Set up automated backups for MongoDB Atlas

## Performance Optimization

1. **PM2 Clustering**: For higher traffic, use PM2 cluster mode
2. **Nginx Caching**: Configure static file caching
3. **CDN**: Use CloudFront for static assets
4. **Database**: Optimize MongoDB queries and indexes

## Maintenance

```bash
# Update application
cd /home/ubuntu/cortex-ai
git pull origin main
npm install
npm run build:prod
pm2 restart all

# Update system
sudo apt update && sudo apt upgrade -y

# Clean up logs
pm2 flush
```

Your Cortex AI Technologies application should now be running on AWS! 🚀