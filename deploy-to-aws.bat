@echo off
echo 🚀 Starting deployment to AWS EC2...

REM Configuration
set EC2_HOST=ec2-13-233-129-111.ap-south-1.compute.amazonaws.com
set EC2_USER=ec2-user
set PEM_FILE=%USERPROFILE%\Downloads\rx.pem
set LOCAL_PROJECT_DIR=E:\Arisks
set REMOTE_DIR=/home/ec2-user/cortex-ai

REM Check if PEM file exists
if not exist "%PEM_FILE%" (
    echo ❌ PEM file not found at: %PEM_FILE%
    echo Please make sure rx.pem is in your Downloads folder
    pause
    exit /b 1
)

echo 📦 Creating deployment package...

REM Create a temporary directory for packaging
set TEMP_DIR=%TEMP%\cortex-ai-deploy
if exist "%TEMP_DIR%" rmdir /s /q "%TEMP_DIR%"
mkdir "%TEMP_DIR%"
cd /d "%TEMP_DIR%"

REM Copy project files
echo 📁 Copying project files...
xcopy "%LOCAL_PROJECT_DIR%" "cortex-ai" /E /I /H /Y

REM Remove unnecessary files
cd cortex-ai
if exist "node_modules" rmdir /s /q "node_modules"
if exist "__pycache__" rmdir /s /q "__pycache__"
if exist ".git" rmdir /s /q ".git"
if exist "backend\__pycache__" rmdir /s /q "backend\__pycache__"
if exist "frontend\node_modules" rmdir /s /q "frontend\node_modules"
if exist "frontend\build" rmdir /s /q "frontend\build"

echo 📦 Compressing project...
cd ..
tar -czf cortex-ai.tar.gz cortex-ai

echo 🚀 Uploading to EC2...

REM Upload the compressed file
scp -i "%PEM_FILE%" cortex-ai.tar.gz "%EC2_USER%@%EC2_HOST%:/home/%EC2_USER%/"

echo 🔧 Setting up on EC2...

REM SSH into EC2 and run setup commands
ssh -i "%PEM_FILE%" "%EC2_USER%@%EC2_HOST%" "echo '📦 Extracting project...' && cd /home/ec2-user && tar -xzf cortex-ai.tar.gz && rm cortex-ai.tar.gz && echo '📦 Updating system packages...' && sudo yum update -y && echo '📦 Installing Node.js...' && curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash - && sudo yum install -y nodejs && echo '📦 Installing Python 3 and pip...' && sudo yum install -y python3 python3-pip && echo '📦 Installing PM2 globally...' && sudo npm install -g pm2 serve && echo '📦 Installing Python dependencies...' && cd /home/ec2-user/cortex-ai/backend && pip3 install -r requirements.txt && echo '📦 Installing Node.js dependencies...' && cd /home/ec2-user/cortex-ai/frontend && npm install && echo '🏗️ Building frontend...' && npm run build:prod && echo '📁 Creating logs directory...' && mkdir -p /home/ec2-user/logs && echo '⚙️ Configuring environment...' && cd /home/ec2-user/cortex-ai/backend && cp production.env .env && echo '🚀 Starting services with PM2...' && pm2 start ecosystem.config.js && cd /home/ec2-user/cortex-ai/frontend && pm2 start ecosystem.config.js && echo '💾 Saving PM2 configuration...' && pm2 save && pm2 startup && echo '✅ Deployment completed!' && echo '📊 PM2 Status:' && pm2 status"

REM Clean up
cd /d "%TEMP%"
rmdir /s /q "%TEMP_DIR%"

echo 🎉 Deployment completed successfully!
echo.
echo 🌐 Access your application:
echo    Frontend: http://13.233.129.111:4001
echo    Backend API: http://13.233.129.111:8001
echo    Admin Panel: http://13.233.129.111:4001/admin
echo.
echo 📊 To check status, SSH into your server and run:
echo    ssh -i %USERPROFILE%\Downloads\rx.pem ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com
echo    pm2 status
echo.
echo 📝 To view logs:
echo    pm2 logs cortex-ai-backend
echo    pm2 logs cortex-ai-frontend

pause
