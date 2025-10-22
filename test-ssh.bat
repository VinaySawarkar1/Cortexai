@echo off
echo Testing SSH connection...
ssh -i "E:\Arisks\rx.pem" -o ConnectTimeout=10 -o StrictHostKeyChecking=no ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com "echo SSH connection successful!"
if %errorlevel% equ 0 (
    echo SSH connection works!
) else (
    echo SSH connection failed with error code: %errorlevel%
)
pause
