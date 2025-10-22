@echo off
echo Starting deployment to AWS EC2...

echo Uploading file to EC2...
scp -i "C:\Users\lenovo\Downloads\rx.pem" cortex-ai.tar.gz ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com:/home/ec2-user/

if %errorlevel% neq 0 (
    echo Upload failed. Please check your SSH connection.
    echo Make sure:
    echo 1. The PEM file exists at C:\Users\lenovo\Downloads\rx.pem
    echo 2. Your EC2 instance is running
    echo 3. Security group allows SSH access on port 22
    pause
    exit /b 1
)

echo Upload successful! Now deploying on EC2...

ssh -i "C:\Users\lenovo\Downloads\rx.pem" ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com "echo 'Extracting project...' && cd /home/ec2-user && tar -xzf cortex-ai.tar.gz && rm cortex-ai.tar.gz && echo 'Checking existing installations...' && if ! command -v node &> /dev/null; then echo 'Node.js already installed:' \$(node --version); else echo 'Installing Node.js...' && curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash - && sudo yum install -y nodejs; fi && if ! command -v python3 &> /dev/null; then echo 'Installing Python3...' && sudo yum install -y python3 python3-pip; else echo 'Python3 already installed:' \$(python3 --version); fi && if ! command -v pm2 &> /dev/null; then echo 'Installing PM2...' && sudo npm install -g pm2 serve; else echo 'PM2 already installed:' \$(pm2 --version); fi && echo 'Installing Python dependencies...' && cd /home/ec2-user/cortex-ai/backend && pip3 install -r requirements.txt && echo 'Installing Node.js dependencies...' && cd /home/ec2-user/cortex-ai/frontend && npm install && echo 'Building frontend...' && npm run build:prod && echo 'Creating logs directory...' && mkdir -p /home/ec2-user/logs && echo 'Configuring environment...' && cd /home/ec2-user/cortex-ai/backend && cp production.env .env && echo 'Current PM2 status:' && pm2 status && echo 'Starting Cortex AI Backend...' && pm2 start ecosystem.config.js --name cortex-ai-backend && echo 'Starting Cortex AI Frontend...' && cd /home/ec2-user/cortex-ai/frontend && pm2 start ecosystem.config.js --name cortex-ai-frontend && echo 'Saving PM2 configuration...' && pm2 save && echo 'Deployment completed!' && echo 'Final PM2 status:' && pm2 status && echo 'Checking ports:' && sudo netstat -tlnp | grep 4001 && sudo netstat -tlnp | grep 8001 && echo 'Your application URLs:' && PUBLIC_IP=\$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4) && echo '   Frontend: http://'$PUBLIC_IP':4001' && echo '   Backend: http://'$PUBLIC_IP':8001' && echo '   Admin Panel: http://'$PUBLIC_IP':4001/admin' && echo 'Your existing applications are still running!'"

if %errorlevel% equ 0 (
    echo.
    echo Deployment completed successfully!
    echo.
    echo Access your NEW application:
    echo    Frontend: http://13.233.129.111:4001
    echo    Backend API: http://13.233.129.111:8001
    echo    Admin Panel: http://13.233.129.111:4001/admin
    echo.
    echo Your existing applications on ports 3000 and 5001 are still running!
) else (
    echo Deployment failed. Please check the error messages above.
)

pause
