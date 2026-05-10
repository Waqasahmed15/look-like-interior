@echo off
echo ========================================
echo  LUXURY INTERIORS - PACKAGE SCRIPT
echo ========================================
echo.
echo Creating package for GitHub upload...
echo.

cd /d "%~dp0"

REM Create a zip file with all project files
echo Packaging files...
powershell -command "Compress-Archive -Path '.\*' -DestinationPath '..\luxury-interiors-package.zip' -Force -CompressionLevel Optimal"

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo  SUCCESS! Package created!
    echo ========================================
    echo.
    echo Package location: C:\Users\HP\luxury-interiors-package.zip
    echo.
    echo NEXT STEPS:
    echo.
    echo 1. Go to: https://github.com/Waqasahmed15/look-like-interior
    echo 2. Click "Add file" - "Upload files"
    echo 3. Drag and drop the luxury-interiors-package.zip file
    echo 4. GitHub will extract it automatically
    echo 5. Click "Commit changes"
    echo.
    echo OR manually upload all files:
    echo 1. Go to: https://github.com/Waqasahmed15/look-like-interior
    echo 2. Click "Add file" - "Upload files"
    echo 3. Drag all files from: C:\Users\HP\luxury-interiors\
    echo 4. Click "Commit changes"
    echo.
    echo After upload, deploy to Vercel:
    echo - Go to: https://vercel.com/new
    echo - Import your repository
    echo - Click Deploy
    echo.
    pause
) else (
    echo.
    echo ERROR: Failed to create package
    echo Please manually copy files to GitHub
    echo.
    pause
)
