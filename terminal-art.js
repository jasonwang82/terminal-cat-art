#!/usr/bin/env node

/**
 * Terminal Pixel Art Display
 * 终端像素艺术显示
 * 
 * 直接在终端运行: node terminal-art.js
 * 或添加执行权限: chmod +x terminal-art.js && ./terminal-art.js
 */

// ANSI 颜色代码
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    
    // 前景色
    black: '\x1b[30m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    
    // 背景色
    bgBlack: '\x1b[40m',
    bgRed: '\x1b[41m',
    bgGreen: '\x1b[42m',
    bgYellow: '\x1b[43m',
    bgBlue: '\x1b[44m',
    bgMagenta: '\x1b[45m',
    bgCyan: '\x1b[46m',
    bgWhite: '\x1b[47m',
    
    // 亮色
    brightGreen: '\x1b[92m',
    brightYellow: '\x1b[93m',
    brightBlue: '\x1b[94m',
    brightCyan: '\x1b[96m',
    brightWhite: '\x1b[97m'
};

// 像素艺术角色（使用 Unicode 块字符）
const pixelArt = [
    "                                            ",
    "          ██████          ██████            ",
    "        ██████████      ██████████          ",
    "        ████░░████  ██  ████░░████          ",
    "      ████░░░░░░████  ████░░░░░░████        ",
    "      ████████▓▓▓▓▓▓▓▓▓▓▓▓████████          ",
    "    ████▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓████          ",
    "    ████▓▓▓▓░░▓▓▓▓▓▓░░▓▓▓▓▓▓████            ",
    "  ██████▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██████        ",
    "    ████████░░░░░░░░░░░░████████            ",
    "        ██████░░░░░░░░██████                ",
    "          ████████████████                  ",
    "                                            "
];

// 彩色版本的像素艺术
function printColorfulArt() {
    console.log('\n');
    console.log(colors.brightGreen + '╔════════════════════════════════════════════════╗' + colors.reset);
    console.log(colors.brightGreen + '║                                                ║' + colors.reset);
    console.log(colors.brightGreen + '║  ' + colors.brightCyan + '🎨  Terminal Cat Art Generator  🎨' + colors.brightGreen + '     ║' + colors.reset);
    console.log(colors.brightGreen + '║                                                ║' + colors.reset);
    console.log(colors.brightGreen + '╚════════════════════════════════════════════════╝' + colors.reset);
    console.log('\n');
    
    // 打印像素艺术
    pixelArt.forEach((line, index) => {
        let coloredLine = line;
        
        // 为不同部分添加颜色
        coloredLine = coloredLine.replace(/█/g, colors.brightWhite + '█' + colors.reset);
        coloredLine = coloredLine.replace(/▓/g, colors.brightBlue + '▓' + colors.reset);
        coloredLine = coloredLine.replace(/░/g, colors.brightYellow + '░' + colors.reset);
        
        console.log('    ' + coloredLine);
    });
    
    console.log('\n');
}

// 打印功能列表
function printFeatures() {
    console.log(colors.brightGreen + '  ╭─────────────────────────────────────╮' + colors.reset);
    console.log(colors.brightGreen + '  │ ' + colors.brightYellow + '✨ Features 功能特点' + colors.brightGreen + '              │' + colors.reset);
    console.log(colors.brightGreen + '  ├─────────────────────────────────────┤' + colors.reset);
    console.log(colors.brightGreen + '  │ ' + colors.white + '• 17 Cell Patterns           ' + colors.brightGreen + '    │' + colors.reset);
    console.log(colors.brightGreen + '  │   ' + colors.dim + '10 Block + 7 Decorative' + colors.brightGreen + '        │' + colors.reset);
    console.log(colors.brightGreen + '  │ ' + colors.white + '• Custom Color Picker        ' + colors.brightGreen + '    │' + colors.reset);
    console.log(colors.brightGreen + '  │   ' + colors.dim + '16 Million+ Colors' + colors.brightGreen + '            │' + colors.reset);
    console.log(colors.brightGreen + '  │ ' + colors.white + '• Smart Color System         ' + colors.brightGreen + '    │' + colors.reset);
    console.log(colors.brightGreen + '  │ ' + colors.white + '• Undo/Redo Support          ' + colors.brightGreen + '    │' + colors.reset);
    console.log(colors.brightGreen + '  │ ' + colors.white + '• Save/Load/Export           ' + colors.brightGreen + '    │' + colors.reset);
    console.log(colors.brightGreen + '  ╰─────────────────────────────────────╯' + colors.reset);
    console.log('\n');
}

// 打印快速开始指南
function printQuickStart() {
    console.log(colors.brightCyan + '  📚 Quick Start 快速开始:' + colors.reset);
    console.log(colors.yellow + '    1. ' + colors.white + 'Run: ' + colors.brightGreen + './start.sh' + colors.reset);
    console.log(colors.yellow + '    2. ' + colors.white + 'Click "PIXEL ART MODE"' + colors.reset);
    console.log(colors.yellow + '    3. ' + colors.white + 'Select a color from palette' + colors.reset);
    console.log(colors.yellow + '    4. ' + colors.white + 'Choose a Block Pattern' + colors.reset);
    console.log(colors.yellow + '    5. ' + colors.white + 'Click canvas to draw!' + colors.reset);
    console.log('\n');
}

// 打印提示信息
function printTips() {
    console.log(colors.brightMagenta + '  💡 Tips 提示:' + colors.reset);
    console.log(colors.cyan + '    • Block Patterns use current color' + colors.reset);
    console.log(colors.cyan + '      方块图案使用当前选择的颜色' + colors.reset);
    console.log(colors.cyan + '    • Decorative Patterns use preset colors' + colors.reset);
    console.log(colors.cyan + '      装饰图案使用预设颜色' + colors.reset);
    console.log(colors.cyan + '    • Press ESC to cancel selection' + colors.reset);
    console.log(colors.cyan + '      按 ESC 键取消选择' + colors.reset);
    console.log('\n');
}

// 打印键盘快捷键
function printShortcuts() {
    console.log(colors.brightYellow + '  ⌨️  Keyboard Shortcuts 键盘快捷键:' + colors.reset);
    console.log(colors.white + '    P' + colors.dim + ' - Pencil Tool      铅笔工具' + colors.reset);
    console.log(colors.white + '    E' + colors.dim + ' - Eraser           橡皮擦' + colors.reset);
    console.log(colors.white + '    B' + colors.dim + ' - Brush            画刷' + colors.reset);
    console.log(colors.white + '    F' + colors.dim + ' - Fill             填充' + colors.reset);
    console.log(colors.white + '    G' + colors.dim + ' - Toggle Grid      切换网格' + colors.reset);
    console.log(colors.white + '    ESC' + colors.dim + ' - Clear Pattern    清除图案' + colors.reset);
    console.log(colors.white + '    Ctrl+Z' + colors.dim + ' - Undo          撤销' + colors.reset);
    console.log(colors.white + '    Ctrl+S' + colors.dim + ' - Export PNG    导出图片' + colors.reset);
    console.log('\n');
}

// 打印底部信息
function printFooter() {
    console.log(colors.brightGreen + '  ═══════════════════════════════════════════════' + colors.reset);
    console.log(colors.brightCyan + '    🚀 Happy Creating! 开始创作吧！' + colors.reset);
    console.log(colors.dim + '    Open http://localhost:8000 in your browser' + colors.reset);
    console.log(colors.brightGreen + '  ═══════════════════════════════════════════════' + colors.reset);
    console.log('\n');
}

// ASCII 版本（无颜色，兼容所有终端）
function printAsciiVersion() {
    const asciiArt = [
        "                                            ",
        "          ######          ######            ",
        "        ##########      ##########          ",
        "        ####..####  ##  ####..####          ",
        "      ####..........####..........####      ",
        "      ########:::::::::::::::########       ",
        "    ####::::::::::::::::::::::::::####     ",
        "    ####::::..::::::::..::::::####         ",
        "  ######::::::::::::::::::::::::::######   ",
        "    ########..............########         ",
        "        ######..........######             ",
        "          ################                 ",
        "                                            "
    ];
    
    console.log('\n');
    console.log('╔════════════════════════════════════════════════╗');
    console.log('║                                                ║');
    console.log('║     Terminal Cat Art Generator                 ║');
    console.log('║     终端猫咪艺术生成器                          ║');
    console.log('║                                                ║');
    console.log('╚════════════════════════════════════════════════╝');
    console.log('\n');
    
    asciiArt.forEach(line => {
        console.log('    ' + line);
    });
    
    console.log('\n');
    console.log('  Features:');
    console.log('    • 17 Cell Patterns (10 Blocks + 7 Decorative)');
    console.log('    • Custom Color Picker (16M+ colors)');
    console.log('    • Smart Color System');
    console.log('    • Undo/Redo Support');
    console.log('    • Save/Load/Export');
    console.log('\n');
    console.log('  Quick Start:');
    console.log('    1. Run: ./start.sh');
    console.log('    2. Click "PIXEL ART MODE"');
    console.log('    3. Select a color');
    console.log('    4. Choose a pattern');
    console.log('    5. Start drawing!');
    console.log('\n');
    console.log('  Happy Creating! 🎨');
    console.log('\n');
}

// 主函数
function main() {
    // 检查是否支持颜色
    const supportsColor = process.stdout.isTTY && 
                         process.env.TERM !== 'dumb' &&
                         !process.env.NO_COLOR;
    
    if (supportsColor) {
        // 打印彩色版本
        printColorfulArt();
        printFeatures();
        printQuickStart();
        printTips();
        printShortcuts();
        printFooter();
    } else {
        // 打印 ASCII 版本
        printAsciiVersion();
    }
}

// 如果直接运行此脚本
if (require.main === module) {
    main();
}

// 导出函数供其他模块使用
module.exports = {
    printColorfulArt,
    printAsciiVersion,
    printFeatures,
    printQuickStart,
    printTips,
    printShortcuts
};

