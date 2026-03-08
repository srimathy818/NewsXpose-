# Create Virtual Environment with Python 3.11
# Run this FIRST before setup_mongodb.ps1

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Virtual Environment Setup (Python 3.11)" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if Python 3.11 is available
Write-Host "Checking for Python 3.11..." -ForegroundColor Yellow

# Try different ways to find Python 3.11
$python311Found = $false
$python311Command = ""

# Method 1: py launcher with -3.11
try {
    $version = py -3.11 --version 2>&1
    if ($version -match "3\.11") {
        $python311Found = $true
        $python311Command = "py -3.11"
        Write-Host "✅ Found Python 3.11 via py launcher: $version" -ForegroundColor Green
    }
} catch {
    # Not found via py launcher
}

# Method 2: Direct python3.11 command
if (-not $python311Found) {
    try {
        $version = python3.11 --version 2>&1
        if ($version -match "3\.11") {
            $python311Found = $true
            $python311Command = "python3.11"
            Write-Host "✅ Found Python 3.11 directly: $version" -ForegroundColor Green
        }
    } catch {
        # Not found
    }
}

# If not found, show installation instructions
if (-not $python311Found) {
    Write-Host "❌ Python 3.11 not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Python 3.11:" -ForegroundColor Yellow
    Write-Host "1. Visit: https://www.python.org/downloads/release/python-3118/" -ForegroundColor White
    Write-Host "2. Download 'Windows installer (64-bit)'" -ForegroundColor White
    Write-Host "3. Run installer and check 'Add Python to PATH'" -ForegroundColor White
    Write-Host "4. After installation, run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "NOTE: You can have multiple Python versions installed!" -ForegroundColor Cyan
    Write-Host "Python 3.11 will be used only in this virtual environment." -ForegroundColor Cyan
    exit 1
}

Write-Host ""

# Check if venv already exists
if (Test-Path "venv") {
    Write-Host "⚠️ Virtual environment 'venv' already exists" -ForegroundColor Yellow
    $response = Read-Host "Delete and recreate? (y/N)"
    if ($response -eq 'y' -or $response -eq 'Y') {
        Write-Host "Deleting existing venv..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force venv
    } else {
        Write-Host "Keeping existing venv. To activate it, run:" -ForegroundColor Cyan
        Write-Host "  .\venv\Scripts\Activate.ps1" -ForegroundColor White
        exit 0
    }
}

# Create virtual environment
Write-Host "Creating virtual environment with Python 3.11..." -ForegroundColor Yellow

if ($python311Command -eq "py -3.11") {
    py -3.11 -m venv venv
} else {
    python3.11 -m venv venv
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Virtual environment created successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to create virtual environment" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Next Steps" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Activate the virtual environment:" -ForegroundColor Yellow
Write-Host "   .\venv\Scripts\Activate.ps1" -ForegroundColor White
Write-Host ""
Write-Host "   If you get an error about execution policy, run:" -ForegroundColor Yellow
Write-Host "   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser" -ForegroundColor White
Write-Host ""
Write-Host "2. Verify you're using Python 3.11:" -ForegroundColor Yellow
Write-Host "   python --version" -ForegroundColor White
Write-Host ""
Write-Host "3. Run the MongoDB setup:" -ForegroundColor Yellow
Write-Host "   .\setup_mongodb.ps1" -ForegroundColor White
Write-Host ""
Write-Host "4. Start developing!" -ForegroundColor Green
Write-Host ""
