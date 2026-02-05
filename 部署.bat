@echo off
chcp 65001 >nul
echo ========================================
echo    运势抽签应用 - 一键部署脚本
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 检查 Vercel CLI...
where vercel >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未找到 Vercel CLI
    echo 正在安装 Vercel CLI...
    npm install -g vercel
) else (
    echo ✅ Vercel CLI 已安装
)

echo.
echo [2/3] 检查构建文件...
if not exist "dist" (
    echo ❌ 未找到 dist 目录，开始构建...
    call npm run build
) else (
    echo ✅ 构建文件已存在
)

echo.
echo [3/3] 开始部署到 Vercel...
echo.
echo ⚠️  首次部署需要登录 Vercel 账号
echo    浏览器会自动打开登录页面
echo    完成授权后回到此窗口继续
echo.
pause

vercel --prod

echo.
echo ========================================
if %errorlevel% equ 0 (
    echo ✅ 部署成功！
    echo.
    echo 🎉 您的应用已上线！
    echo 复制上方显示的 URL 链接分享给朋友
) else (
    echo ❌ 部署失败
    echo.
    echo 请尝试以下方法：
    echo 1. 访问 https://vercel.com/new
    echo 2. 将 dist 文件夹拖拽到网页上
    echo 3. 点击 Deploy 按钮
)
echo ========================================
echo.
pause
