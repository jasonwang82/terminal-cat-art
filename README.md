# 终端 ASCII 猫生成器

一个功能强大的终端风格 ASCII 艺术生成器,支持预设猫咪图案、自由绘图和像素艺术创作。

## ✨ 功能特点

### 1. 预设 ASCII 猫咪图案
- 5种精心设计的猫咪图案
- 三种版本：ASCII、Unicode块字符、Emoji
- 一键复制和随机生成
- 实时统计信息显示

### 2. 自由绘图模式
- 画笔和橡皮擦工具
- 可调节画笔大小
- 清空和填充功能
- 转换为 ASCII 艺术
- 实时预览

### 3. 像素艺术模式
- 可调节网格大小 (10x10 到 40x40)
- **20种预设颜色 + 自定义颜色选择器** ⭐ (1600万+ 颜色)
- 多种绘图工具：
  - 铅笔、画刷、橡皮擦
  - 填充、吸管工具
  - 线条、矩形、圆形
  - 选择、移动、复制/粘贴

### 4. **Cell Pattern 系统** (方块图案)

#### 方块图案 (Block Patterns)
10种基本几何方块形状,适合创建像素游戏或图案设计:
- Block L - L形方块
- Block Dot - 单点
- Block Square - 小方块
- Block I - I形(垂直线)
- Block T - T形
- Block Corner - 角落形
- Block Z - Z形
- Block J - J形
- Block S - S形
- Block Grid - 网格点阵

#### 装饰图案 (Decorative Patterns)
7种复杂装饰图案:
- Cat Face - 橙色猫脸
- Heart - 心形
- Star - 星形
- Smiley - 笑脸
- Tree - 树
- House - 房子
- GitHub Cat - 灰色GitHub风格猫 ⭐ 新增

#### 使用方法
1. 切换到 "PIXEL ART MODE"
2. **使用方块图案**: 先从调色板选择颜色，然后选择 Block Pattern，图案会用你选择的颜色渲染 ⭐
3. **使用装饰图案**: 直接选择 Decorative Pattern，图案使用预设颜色
4. 在画布上点击,图案会以点击位置为中心绘制
5. 按 ESC 键取消选择

**重要特性**: 
- **Block Patterns** 使用当前选中的颜色（可自定义）
- **Decorative Patterns** 使用预设颜色（保持原始设计）

### 5. 高级功能
- 撤销/重做支持 (Ctrl+Z / Ctrl+Y)
- 保存/加载功能 (3个保存槽位)
- 导出为 PNG 图片
- 导出为 JSON 数据
- **像素数据导出** - 导出每个像素的位置和颜色信息 ⭐ 新增
- 预定义形状工具 (星形、心形、三角形等)
- 网格显示切换
- 不透明度控制

## 🚀 快速开始

### 方法 1: 使用启动脚本 (推荐) ⭐
```bash
# 显示像素艺术并启动服务器
./start.sh
```
**特色**: 启动时在终端显示可爱的像素艺术！🎨

### 方法 2: 直接打开
```bash
# 在浏览器中直接打开 index.html
open index.html
```

### 方法 2: 使用 Python 服务器
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后在浏览器中访问: `http://localhost:8000/index.html`

### 方法 3: 使用 Node.js
```bash
# 安装 http-server (首次)
npm install -g http-server

# 启动服务器
http-server -p 8000
```

## ⌨️ 键盘快捷键

### 全局快捷键
- `Ctrl/Cmd + C` - 复制当前内容
- `Ctrl/Cmd + R` - 随机生成猫咪
- `1-5` - 快速切换预设猫咪图案

### 像素艺术模式快捷键
- `P` - 铅笔工具
- `B` - 画刷工具
- `E` - 橡皮擦工具
- `F` - 填充工具
- `L` - 线条工具
- `R` - 矩形工具
- `G` - 切换网格显示
- `ESC` - 清除 Cell Pattern 选择
- `Ctrl/Cmd + Z` - 撤销
- `Ctrl/Cmd + Y` - 重做
- `Ctrl/Cmd + S` - 导出为图片

## 🎨 使用示例

### 示例 1: 使用方块图案创建像素艺术
1. 点击 "PIXEL ART MODE"
2. 选择网格大小 (推荐 20x20)
3. 在 "Block Patterns" 面板中选择 "Block L"
4. 在画布上点击多次,创建你的图案
5. 使用其他方块组合创建更复杂的设计

### 示例 2: 绘制装饰性场景
1. 进入 "PIXEL ART MODE"
2. 从 "Decorative Patterns" 选择 "Tree"
3. 在画布底部点击放置树
4. 选择 "House" 并放置在树旁
5. 选择 "Heart" 装饰场景

### 示例 3: 转换为 ASCII 艺术
1. 创建你的像素艺术
2. 点击 "CONVERT TO ASCII" 按钮
3. ASCII 版本会显示在画布下方
4. 点击 "COPY CANVAS" 复制到剪贴板

## 📁 文件结构

```
terminal-cat-art/
├── index.html              # 主应用文件 (包含 HTML, CSS, JavaScript)
├── CELL_PATTERNS.md        # Cell Pattern 详细文档
└── README.md              # 本文件
```

## 🎨 终端像素艺术

启动应用时，你会看到一个可爱的像素艺术角色！

### 查看方式
1. **终端**: 运行 `./start.sh` 或 `node terminal-art.js`
2. **浏览器控制台**: 打开开发者工具（F12）查看彩色欢迎信息
3. **独立显示**: `node terminal-art.js`

详细信息请查看 [TERMINAL_ART.md](TERMINAL_ART.md)

## 🛠️ 技术栈

- 纯 HTML5
- CSS3 (Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Canvas API
- Local Storage API
- ANSI 终端颜色 (可选)

## 🎯 特色亮点

### 终端风格设计
- 黑色背景 + 绿色文本
- Courier New 等宽字体
- 矩阵雨背景动画
- 终端窗口样式
- 打字机效果

### Cell Pattern 系统优势
- **分类清晰**: 方块图案和装饰图案分开显示
- **高质量预览**: 80x80 高分辨率 canvas 渲染
- **像素完美**: 禁用图像平滑,保持清晰边缘
- **视觉反馈**: 选中状态有明显的发光效果
- **智能居中**: 图案自动以点击位置为中心
- **边界检查**: 自动处理画布边缘

### 响应式设计
- 支持触摸设备
- 移动端友好
- 自适应布局

## 📝 Cell Pattern 实现细节

### CellPattern 类
```javascript
class CellPattern {
    constructor(name, data, size)
    getData()      // 获取图案数据
    getSize()      // 获取图案大小
}
```

### 图案数据格式
```javascript
// 5x5 方块图案示例
[
    ['#00FF00', '#00FF00', null, null, null],
    ['#00FF00', null, null, null, null],
    ['#00FF00', null, null, null, null],
    ['#00FF00', null, null, null, null],
    ['#00FF00', '#00FF00', '#00FF00', null, null]
]
```

### 应用图案流程
1. 用户点击 Cell Pattern 面板中的图案
2. `selectCellPattern()` 被调用,更新状态
3. 工具自动切换到 `cell-pattern` 模式
4. 用户点击画布
5. `applyCellPattern()` 被调用
6. 图案数据被遍历并绘制到画布
7. 操作保存到撤销栈

## 🐛 已知问题

无已知问题

## 🔮 未来改进方向

- [ ] 添加图案旋转功能
- [ ] 支持图案缩放
- [ ] 允许用户创建和保存自定义图案
- [ ] 添加图案库导入/导出
- [ ] 支持自定义颜色方案
- [ ] 添加图案动画预览
- [ ] 多层支持

## 📄 许可证

MIT License

## 👨‍💻 作者

Created with ❤️ by AI Assistant

---

**享受创作! 🎨✨**

