# SSH Connection Script with Password
$password = "Vinay@123456789"
$hostname = "cortexai@40.81.244.163"

Write-Host "🔐 Connecting to Azure VM..." -ForegroundColor Green
Write-Host "Host: $hostname" -ForegroundColor Yellow

# Create a temporary script for SSH with password
$sshScript = @"
`$password = '$password'
`$hostname = '$hostname'

# Function to send password
function Send-Password {
    param([string]`$prompt)
    if (`$prompt -match "password") {
        return `$password
    }
    return ""
}

# Connect with SSH
ssh `$hostname
"@

$sshScript | Out-File -FilePath "ssh-connect.ps1" -Encoding UTF8

Write-Host "📝 SSH script created. Run: .\ssh-connect.ps1" -ForegroundColor Cyan
Write-Host "Or manually enter password when prompted: $password" -ForegroundColor Yellow
