@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo.
echo   个人主页模板 · 本地预览
echo   ----------------------------
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo   [错误] 没有找到 Node.js。
  echo   请先安装 Node.js 22.23.4 或更高版本：https://nodejs.org/
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo   首次运行，正在安装依赖，可能需要几分钟...
  call npm install
  if errorlevel 1 (
    echo.
    echo   [错误] 依赖安装失败。请检查网络后重试，或在命令行运行 npm install。
    echo.
    pause
    exit /b 1
  )
)

echo   正在启动：http://127.0.0.1:4321
echo   浏览器会在几秒后自动打开；关闭这个窗口即可停止服务。
echo.

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 5; Start-Process 'http://127.0.0.1:4321'"
call npm run dev -- --host 127.0.0.1 --port 4321

echo.
echo   服务已停止。
pause
