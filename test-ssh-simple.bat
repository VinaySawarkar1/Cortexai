@echo off
echo Testing SSH connection with original method...
echo.

REM Try the exact command that worked before
ssh -i "C:\Users\lenovo\Downloads\rx.pem" ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com "echo SSH connection successful!"

if %errorlevel% equ 0 (
    echo.
    echo ✅ SSH connection works!
    echo You can now proceed with deployment.
) else (
    echo.
    echo ❌ SSH connection failed.
    echo Let's try alternative methods...
    echo.
    
    REM Try with different options
    echo Trying with ConnectTimeout...
    ssh -i "C:\Users\lenovo\Downloads\rx.pem" -o ConnectTimeout=10 ec2-user@ec2-13-233-129-111.ap-south-1.compute.amazonaws.com "echo SSH connection successful!"
    
    if %errorlevel% equ 0 (
        echo ✅ SSH connection works with timeout!
    ) else (
        echo ❌ Still failing. Let's check the PEM file...
        echo.
        echo Checking PEM file permissions...
        icacls "C:\Users\lenovo\Downloads\rx.pem"
    )
)

echo.
echo Press any key to continue...
pause >nul
