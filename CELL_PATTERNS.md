# Cell Pattern 功能说明

## 概述

已将方块形状重构到新的 `CellPattern` 类中。现在可以通过点击网格单元格来渲染预定义的图案。

图案分为两大类：
- **方块图案（Block Patterns）**: 简单的几何方块形状
- **装饰图案（Decorative Patterns）**: 复杂的装饰性图案

## 新增的 CellPattern 类

### 类结构
```javascript
class CellPattern {
    constructor(name, data, size)
    getData()      // 获取图案数据
    getSize()      // 获取图案大小
    static createAllPatterns()  // 创建所有预定义图案
}
```

### 方块图案（Block Patterns）
10种基本方块形状,每个都是5x5网格:

1. **Block L** - L形方块
2. **Block Dot** - 单点
3. **Block Square** - 小方块 (2x2)
4. **Block I** - I形（垂直线）
5. **Block T** - T形
6. **Block Corner** - 角落形
7. **Block Z** - Z形
8. **Block J** - J形
9. **Block S** - S形
10. **Block Grid** - 网格点阵

### 装饰图案（Decorative Patterns）
7种复杂的装饰图案,尺寸各异:

- **Cat Face** - 橙色猫脸 (10x10)
- **Heart** - 心形 (8x8)
- **Star** - 星形 (7x7)
- **Smiley** - 笑脸 (7x7)
- **Tree** - 树 (5x5)
- **House** - 房子 (5x5)
- **GitHub Cat** - 灰色GitHub风格猫 (12x12) ⭐ 新增

## 使用方法

### 1. 进入像素艺术模式
1. 打开 `index.html`
2. 点击 "PIXEL ART MODE" 按钮
3. 页面会显示像素画布和工具面板

### 2. 选择方块图案 (Block Pattern)
- 在左侧工具栏找到 **"Block Patterns (方块形状)"** 面板
- **先从颜色调色板选择你想要的颜色** ⭐ 重要!
- **单击**任意方块图案选择它
- 状态栏会显示当前选中的方块名称 (使用当前颜色)
- 选中的图案会有绿色高亮边框和发光效果
- **方块图案会使用你选择的颜色渲染到画布上**

### 3. 选择装饰图案 (Decorative Pattern)
- 在 **"Decorative Patterns (装饰图案)"** 面板中
- **单击**任意装饰图案选择它
- 状态栏会更新显示选中的装饰图案
- **装饰图案会使用预设的颜色**（不受调色板影响）

### 4. 在画布上绘制
- 选择图案后，光标会自动变成复制图标 (copy)
- **单击**画布上的任意单元格,图案会以点击位置为中心绘制
- 图案会根据其大小自动居中对齐
- 每次点击都会在新位置重复该图案

### 5. 清除选择
- 按 **ESC** 键清除当前选中的图案
- 或者点击其他绘图工具(铅笔、橡皮擦等)

### 6. 快捷键
- **ESC** - 清除当前选择的 cell pattern
- **G** - 切换网格显示
- **P** - 铅笔工具
- **E** - 橡皮擦工具
- **B** - 画刷工具
- **F** - 填充工具
- **Ctrl+Z** - 撤销
- **Ctrl+Y** - 重做
- **Ctrl+S** - 导出为图片

## 技术实现

### 核心功能

1. **applyCellPattern(x, y, pattern)** - 在指定位置应用图案
   - 自动将图案居中到点击位置
   - 检查边界，防止越界
   - 自动保存到撤销栈
   - 支持任意大小的图案
   - **智能颜色处理**:
     - Block 类型: 使用当前选中的颜色（currentColor）
     - Decorative 类型: 使用图案预设颜色

2. **selectCellPattern(pattern, element, type)** - 选择图案
   - 更新UI状态
   - 根据类型(block/decor)更新不同的状态指示器
   - 切换到 cell-pattern 模式
   - 自动更改光标为复制图标

3. **createPatternItem(pattern, type)** - 创建图案预览元素
   - 使用高分辨率 canvas (80x80) 渲染预览
   - 禁用图像平滑以保持像素清晰
   - 为方块图案添加细微边框以提高可见性
   - 支持点击选择

4. **initPatternTemplates()** - 初始化图案面板
   - 将图案分为两组：方块图案和装饰图案
   - 分别渲染到不同的面板中
   - 自动生成所有预定义图案

5. **setAdvancedTool(tool)** - 切换工具
   - 切换到其他工具时自动清除图案选择
   - 同步更新光标样式和像素工具
   - 重置所有状态指示器

### 事件处理

- 鼠标点击事件优先检查是否在 cell-pattern 模式
- cell-pattern 模式下禁用拖动绘制(每次点击应用一次图案)
- 支持触摸设备
- ESC键清除图案选择并重置工具

## 样式优化

### 增强的 CSS 样式
- `.pattern-item` - 改进的图案容器样式
  - 更大的最小高度 (70px)
  - 3列网格布局,更大的图案预览
  - 2px 绿色边框
  - 圆角和过渡动画

- `.pattern-item:hover` - 悬停效果
  - 青色边框高亮
  - 发光效果
  - 轻微放大 (1.05x)

- `.pattern-item.active` - 选中状态
  - 3px 绿色加粗边框
  - 强烈的外发光和内发光效果
  - 更大的缩放 (1.08x)
  - 背景颜色变亮

- `.pattern-templates` - 图案容器
  - 3列网格布局 (原来是4列)
  - 更大的间距和内边距
  - 最大高度 250px with 滚动条
  - 自定义滚动条样式

## 浏览器访问

启动本地服务器后，在浏览器中访问：
```
http://localhost:8000/index.html
```

然后：
1. 点击顶部的 "PIXEL ART MODE" 按钮
2. 在左侧的 "Cell Patterns" 面板中点击任意图案
3. 在画布上点击以应用图案

## 改进建议

未来可以考虑：
- 添加图案旋转功能
- 支持自定义颜色方案
- 允许用户创建和保存自定义图案
- 添加图案预览悬停效果
- 支持图案缩放

