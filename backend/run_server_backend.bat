@echo off
cd %~dp0
echo Activating virtual environment...
if exist venv311\Scripts\activate.bat (
    call venv311\Scripts\activate.bat
) else if exist venv\Scripts\activate.bat (
    call venv\Scripts\activate.bat
) else (
    echo Virtual environment not found! Please run setup first.
    pause
    exit /b 1
)

echo Starting Django server on port 8000...
python manage.py runserver 0.0.0.0:8000
pause
