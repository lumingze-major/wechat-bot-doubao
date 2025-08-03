@echo off
chcp 65001 >nul
echo ========================================
echo    微信机器人项目打包工具
echo    准备上传到GitHub仓库
echo ========================================
echo.

:: 创建打包目录
set PACKAGE_DIR=wechat-bot-doubao-package
if exist %PACKAGE_DIR% (
    echo 删除旧的打包目录...
    rmdir /s /q %PACKAGE_DIR%
)

echo 创建打包目录: %PACKAGE_DIR%
mkdir %PACKAGE_DIR%

:: 复制需要上传的文件
echo.
echo 复制项目文件...
copy package.json %PACKAGE_DIR%\ >nul
echo ✓ package.json

copy bot.js %PACKAGE_DIR%\ >nul
echo ✓ bot.js

copy README.md %PACKAGE_DIR%\ >nul
echo ✓ README.md

copy .env.example %PACKAGE_DIR%\ >nul
echo ✓ .env.example

copy test.js %PACKAGE_DIR%\ >nul
echo ✓ test.js

copy .gitignore %PACKAGE_DIR%\ >nul
echo ✓ .gitignore

copy upload_to_github.md %PACKAGE_DIR%\ >nul
echo ✓ upload_to_github.md

:: 检查是否存在package-lock.json
if exist package-lock.json (
    copy package-lock.json %PACKAGE_DIR%\ >nul
    echo ✓ package-lock.json
)

echo.
echo ========================================
echo 打包完成！
echo ========================================
echo.
echo 打包目录: %PACKAGE_DIR%
echo.
echo 接下来的步骤：
echo 1. 打开 %PACKAGE_DIR% 文件夹
echo 2. 选择所有文件
echo 3. 访问 GitHub 仓库页面
echo 4. 点击 "Add file" ^> "Upload files"
echo 5. 拖拽文件到上传区域
echo 6. 填写提交信息并提交
echo.
echo 详细说明请查看: upload_to_github.md
echo.
pause

:: 打开打包目录
start explorer %PACKAGE_DIR%