@echo off
echo ========================================
echo   PORTFOLIO DEPLOYMENT SCRIPT
echo ========================================
echo.

echo [1/4] Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)

echo.
echo [2/4] Build successful! ✅
echo.

echo [3/4] Your project is ready for deployment!
echo.

echo ========================================
echo   DEPLOYMENT OPTIONS:
echo ========================================
echo.
echo 1. NETLIFY (Recommended):
echo    - Go to https://netlify.com
echo    - Drag and drop the .next folder
echo    - Your site will be LIVE instantly!
echo.
echo 2. GITHUB + NETLIFY:
echo    - Push to GitHub first
echo    - Connect GitHub repo to Netlify
echo    - Automatic deployments forever!
echo.

echo [4/4] Opening deployment guide...
start LIVE_DEPLOYMENT_GUIDE.md

echo.
echo ========================================
echo   READY TO DEPLOY! 🚀
echo ========================================
echo.
echo Your portfolio is built and ready!
echo Follow the guide that just opened.
echo.
pause