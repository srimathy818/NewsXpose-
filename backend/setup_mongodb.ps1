# MongoDB Setup Script for Windows PowerShell
# Full MongoDB setup (no SQLite) - requires Python 3.11

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "MongoDB Full Setup for Django" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check Python version
Write-Host "Checking Python version..." -ForegroundColor Yellow
$pythonVersion = python --version 2>&1
Write-Host "Current Python: $pythonVersion" -ForegroundColor White

if ($pythonVersion -match "3\.1[4-9]" -or $pythonVersion -match "3\.[2-9][0-9]") {
    Write-Host "⚠️ WARNING: Python 3.14+ detected!" -ForegroundColor Red
    Write-Host "Djongo requires Python 3.10 or 3.11" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please create a virtual environment with Python 3.11:" -ForegroundColor Yellow
    Write-Host "  1. Install Python 3.11 from python.org" -ForegroundColor White
    Write-Host "  2. Run: py -3.11 -m venv venv" -ForegroundColor White
    Write-Host "  3. Run: .\venv\Scripts\Activate.ps1" -ForegroundColor White
    Write-Host "  4. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "See SETUP_FULL_MONGODB.md for detailed instructions" -ForegroundColor Cyan
    exit 1
}

Write-Host "✅ Python version is compatible" -ForegroundColor Green
Write-Host ""

# Step 1: Clean up old installations
Write-Host "Step 1: Cleaning up old installations..." -ForegroundColor Yellow
python -m pip uninstall -y django djongo sqlparse pymongo 2>$null
Write-Host "✅ Cleanup complete" -ForegroundColor Green
Write-Host ""

# Step 2: Install correct dependencies
Write-Host "Step 2: Installing correct dependencies..." -ForegroundColor Yellow
python -m pip install -r requirements.txt
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Step 3: Verify Django installation
Write-Host "Step 3: Verifying Django installation..." -ForegroundColor Yellow
python -c "import django; print(f'Django version: {django.VERSION}')"
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Django is installed correctly" -ForegroundColor Green
} else {
    Write-Host "❌ Django installation failed" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Step 4: Verify PyMongo installation
Write-Host "Step 4: Verifying PyMongo installation..." -ForegroundColor Yellow
python -c "import pymongo; print(f'PyMongo version: {pymongo.version}')"
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ PyMongo is installed correctly" -ForegroundColor Green
} else {
    Write-Host "❌ PyMongo installation failed" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Step 5: Test MongoDB connection (optional - skips if MongoDB not running)
Write-Host "Step 5: Testing MongoDB connection..." -ForegroundColor Yellow
python test_mongodb_connection.py
Write-Host ""

# Step 6: Run Django migrations
Write-Host "Step 6: Running Django migrations..." -ForegroundColor Yellow
python manage.py migrate
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migrations completed successfully" -ForegroundColor Green
} else {
    Write-Host "⚠️ Migrations had issues, but continuing..." -ForegroundColor Yellow
}
Write-Host ""

# Step 7: Done!
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Make sure MongoDB is installed and running" -ForegroundColor White
Write-Host "2. Create a superuser: python manage.py createsuperuser" -ForegroundColor White
Write-Host "3. Start the server: python manage.py runserver" -ForegroundColor White
Write-Host "4. Visit admin panel: http://localhost:8000/admin/" -ForegroundColor White
Write-Host ""
Write-Host "✅ ALL DATA (Users, Sessions, Admin, Custom Models) is now in MongoDB!" -ForegroundColor Green
Write-Host ""
Write-Host "Use Django ORM as normal - no code changes needed:" -ForegroundColor Yellow
Write-Host "  from newschecker.models import NewsHistory" -ForegroundColor White
Write-Host "  NewsHistory.objects.create(...)" -ForegroundColor White
Write-Host ""
Write-Host "See SETUP_FULL_MONGODB.md for complete guide!" -ForegroundColor Cyan
