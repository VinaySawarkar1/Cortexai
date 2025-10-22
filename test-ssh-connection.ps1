# SSH Connection Test Script
Write-Host "Testing SSH connection to AWS EC2..." -ForegroundColor Green

# Set the PEM file path
$pemFile = "E:\Arisks\rx.pem"
$hostname = "ec2-13-233-129-111.ap-south-1.compute.amazonaws.com"
$username = "ec2-user"

# Check if PEM file exists
if (Test-Path $pemFile) {
    Write-Host "✅ PEM file found: $pemFile" -ForegroundColor Green
    
    # Set proper permissions
    Write-Host "Setting PEM file permissions..." -ForegroundColor Yellow
    icacls $pemFile /inheritance:r
    icacls $pemFile /grant:r "$env:USERNAME:(R)"
    
    # Test SSH connection
    Write-Host "Testing SSH connection..." -ForegroundColor Yellow
    $sshCommand = "ssh -i `"$pemFile`" -o ConnectTimeout=10 -o StrictHostKeyChecking=no $username@$hostname `"echo 'SSH connection successful!'`""
    
    try {
        $result = Invoke-Expression $sshCommand
        Write-Host "✅ SSH connection successful!" -ForegroundColor Green
        Write-Host $result
    }
    catch {
        Write-Host "❌ SSH connection failed: $($_.Exception.Message)" -ForegroundColor Red
    }
}
else {
    Write-Host "❌ PEM file not found: $pemFile" -ForegroundColor Red
}

Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
