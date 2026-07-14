@echo off
title Villa Bali - Git Setup
color 0A

echo.
echo ========================================
echo    VILLA BALI - SETUP & DEPLOY
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Checking Git installation...
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Git belum terinstall!
    echo.
    echo Silakan download dulu:
    echo https://git-scm.com/download/win
    echo.
    pause
    exit /b
)

echo [OK] Git ditemukan!
echo.

echo [2/5] Initializing Git repository...
git init
echo.

echo [3/5] Adding files...
git add .
echo.

echo [4/5] Committing files...
git commit -m "Villa Bali Website - Initial Commit"
echo.

echo [5/5] Setup complete!
echo.

echo ========================================
echo    SETUP SELESAI!
echo ========================================
echo.
echo Langkah selanjutnya:
echo 1. Buka: https://github.com/new
echo 2. Buat repository baru
echo 3. Namai: villa-bali-website
echo 4. JANGAN centang "Add README"
echo 5. Klik "Create repository"
echo 6. Copy perintah "git remote add origin..."
echo 7. Paste di Command Prompt ini
echo 8. Ketik: git push -u origin main
echo.
echo Setelah push ke GitHub:
echo 1. Buka: https://netlify.com
echo 2. Login dengan GitHub
echo 3. Klik "Add new site"
echo 4. Pilih "Import from Git"
echo 5. Pilih repository villa-bali-website
echo 6. Klik "Deploy site"
echo.
echo Link website akan muncul dalam 1-2 menit!
echo.
pause
