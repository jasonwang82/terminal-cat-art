#!/bin/bash

# Terminal Cat Art Generator - Quick Start Script
# 终端 ASCII 猫生成器 - 快速启动脚本

# 显示像素艺术（如果 node 可用）
if command -v node &> /dev/null; then
    node terminal-art.js
else
    # 备用 ASCII 艺术
    echo ""
    echo "╔════════════════════════════════════════╗"
    echo "║   Terminal Cat Art Generator           ║"
    echo "║   终端猫咪艺术生成器                    ║"
    echo "╚════════════════════════════════════════╝"
    echo ""
fi

echo "Starting local server..."
echo "正在启动本地服务器..."
echo ""

# Try Python 3 first
if command -v python3 &> /dev/null; then
    echo "✓ Using Python 3"
    echo "✓ 使用 Python 3"
    echo ""
    echo "Server running at: http://localhost:8000"
    echo "服务器运行在: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "按 Ctrl+C 停止服务器"
    echo ""
    
    # Try to open browser automatically
    if command -v open &> /dev/null; then
        open http://localhost:8000/index.html
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000/index.html
    fi
    
    python3 -m http.server 8000
    
# Try Python 2
elif command -v python &> /dev/null; then
    echo "✓ Using Python 2"
    echo "✓ 使用 Python 2"
    echo ""
    echo "Server running at: http://localhost:8000"
    echo "服务器运行在: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "按 Ctrl+C 停止服务器"
    echo ""
    
    # Try to open browser automatically
    if command -v open &> /dev/null; then
        open http://localhost:8000/index.html
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000/index.html
    fi
    
    python -m SimpleHTTPServer 8000
    
# Try Node.js http-server
elif command -v http-server &> /dev/null; then
    echo "✓ Using Node.js http-server"
    echo "✓ 使用 Node.js http-server"
    echo ""
    echo "Server running at: http://localhost:8000"
    echo "服务器运行在: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "按 Ctrl+C 停止服务器"
    echo ""
    
    # Try to open browser automatically
    if command -v open &> /dev/null; then
        open http://localhost:8000/index.html
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000/index.html
    fi
    
    http-server -p 8000
    
else
    echo "✗ Error: No suitable HTTP server found"
    echo "✗ 错误: 未找到合适的HTTP服务器"
    echo ""
    echo "Please install one of the following:"
    echo "请安装以下任一工具:"
    echo "  - Python 3 (recommended)"
    echo "  - Python 2"
    echo "  - Node.js http-server (npm install -g http-server)"
    echo ""
    echo "Or simply open index.html directly in your browser"
    echo "或者直接在浏览器中打开 index.html"
    exit 1
fi

