# 像素数据导出功能

## 🎯 功能概述

新增的**像素数据导出**功能允许你导出画布上每个有颜色的像素的详细信息，包括：
- 像素的位置（行号和列号）
- 像素的颜色值（十六进制格式）

## 📍 位置

在 **PIXEL ART MODE** 中，画布控制按钮区域的右侧：
```
[DRAW] [ERASE] [FLOOD FILL] [EYEDROPPER] [CLEAR] 
[CONVERT TO ASCII] [COPY CANVAS] [EXPORT PIXEL DATA] ⭐
```

## 🚀 使用方法

### 步骤 1: 创建像素艺术
1. 进入 **PIXEL ART MODE**
2. 选择颜色并绘制你的像素艺术
3. 使用任何工具（Block Patterns, Decorative Patterns, 或绘图工具）

### 步骤 2: 导出数据
1. 点击 **"EXPORT PIXEL DATA"** 按钮
2. 等待数据生成（通常是即时的）
3. 查看显示的像素数据

### 步骤 3: 复制数据
1. 点击生成的 **"COPY PIXEL DATA"** 按钮
2. 数据会自动复制到剪贴板
3. 可以粘贴到任何文本编辑器

## 📊 输出格式

### 标题部分
```
╔═══════════════════════════════════════════════════════╗
║           像素数据导出 / Pixel Data Export           ║
╠═══════════════════════════════════════════════════════╣
║  网格大小 Grid Size: 20x20
║  像素总数 Total Pixels: 15
╚═══════════════════════════════════════════════════════╝

格式: 第X行第Y列，颜色值
Format: Row X Column Y, Color
════════════════════════════════════════════════════════
```

### 数据部分
每个像素的信息包含：
```
   1. 第 1行第 1列，颜色: #FF0000
      Row  1 Column  1, Color: #FF0000

   2. 第 1行第 2列，颜色: #00FF00
      Row  1 Column  2, Color: #00FF00

   3. 第 2行第 3列，颜色: #0000FF
      Row  2 Column  3, Color: #0000FF
```

### 完整示例
```
╔═══════════════════════════════════════════════════════╗
║           像素数据导出 / Pixel Data Export           ║
╠═══════════════════════════════════════════════════════╣
║  网格大小 Grid Size: 20x20
║  像素总数 Total Pixels: 3
╚═══════════════════════════════════════════════════════╝

格式: 第X行第Y列，颜色值
Format: Row X Column Y, Color
════════════════════════════════════════════════════════

   1. 第 5行第10列，颜色: #FF0000
      Row  5 Column 10, Color: #FF0000

   2. 第 5行第11列，颜色: #FF0000
      Row  5 Column 11, Color: #FF0000

   3. 第 6行第10列，颜色: #00FF00
      Row  6 Column 10, Color: #00FF00


════════════════════════════════════════════════════════
导出完成！Export Complete!
点击下方按钮复制数据 / Click button below to copy data
```

## 🔍 技术细节

### 坐标系统
- **行号 (Row)**: 从上到下，从 1 开始
- **列号 (Column)**: 从左到右，从 1 开始
- 左上角是 (1, 1)
- 右下角是 (gridSize, gridSize)

### 颜色格式
- 十六进制格式: `#RRGGBB`
- 示例:
  - `#FF0000` - 红色
  - `#00FF00` - 绿色
  - `#0000FF` - 蓝色
  - `#FFFFFF` - 白色
  - `#000000` - 黑色

### 遍历顺序
像素按照以下顺序导出：
1. 从第1行开始
2. 从左到右扫描每一列
3. 然后移到下一行
4. 重复直到最后一行

```
示例顺序（5x5 网格）:
1  →  2  →  3  →  4  →  5
↓
6  →  7  →  8  →  9  → 10
↓
11 → 12 → 13 → 14 → 15
↓
16 → 17 → 18 → 19 → 20
↓
21 → 22 → 23 → 24 → 25
```

## 💡 使用场景

### 1. 代码重建
将像素艺术转换为代码：
```javascript
// 使用导出的数据重建图像
const pixels = [
    { row: 1, col: 1, color: '#FF0000' },
    { row: 1, col: 2, color: '#00FF00' },
    // ...
];

pixels.forEach(p => {
    drawPixel(p.row - 1, p.col - 1, p.color);
});
```

### 2. 数据分析
分析你的像素艺术：
```javascript
// 统计使用的颜色
const colorCount = {};
pixelData.forEach(p => {
    colorCount[p.color] = (colorCount[p.color] || 0) + 1;
});
```

### 3. 格式转换
转换为其他格式：
```python
# Python 示例
pixels = [
    (1, 1, '#FF0000'),
    (1, 2, '#00FF00'),
]

# 转换为其他格式
for row, col, color in pixels:
    print(f"Pixel at ({row}, {col}): {color}")
```

### 4. 备份和恢复
保存像素数据为文本文件，以后可以恢复。

### 5. 文档记录
记录每个像素的位置，便于说明和文档编写。

## 🎨 实际应用示例

### 示例 1: 简单的红色方块
```
绘制: 2x2 红色方块在中心

导出数据:
   1. 第10行第10列，颜色: #FF0000
      Row 10 Column 10, Color: #FF0000

   2. 第10行第11列，颜色: #FF0000
      Row 10 Column 11, Color: #FF0000

   3. 第11行第10列，颜色: #FF0000
      Row 11 Column 10, Color: #FF0000

   4. 第11行第11列，颜色: #FF0000
      Row 11 Column 11, Color: #FF0000
```

### 示例 2: 使用 Block Pattern
```
使用: Block L (绿色)
位置: 左上角

导出数据:
   1. 第 1行第 1列，颜色: #00FF00
   2. 第 1行第 2列，颜色: #00FF00
   3. 第 2行第 1列，颜色: #00FF00
   4. 第 3行第 1列，颜色: #00FF00
   5. 第 4行第 1列，颜色: #00FF00
   6. 第 5行第 1列，颜色: #00FF00
   7. 第 5行第 2列，颜色: #00FF00
   8. 第 5行第 3列，颜色: #00FF00
```

### 示例 3: 彩色渐变
```
使用: 自定义颜色 + Block I
颜色: #FF0000, #FF8800, #FFFF00

导出数据:
   1. 第10行第 5列，颜色: #FF0000
   2. 第10行第 6列，颜色: #FF8800
   3. 第10行第 7列，颜色: #FFFF00
```

## 🔧 高级用法

### 脚本自动化
```javascript
// 读取导出的数据
const data = `
   1. 第 1行第 1列，颜色: #FF0000
   2. 第 1行第 2列，颜色: #00FF00
`;

// 解析数据
const regex = /第\s*(\d+)行第\s*(\d+)列，颜色:\s*(#[0-9A-Fa-f]{6})/g;
const pixels = [];
let match;

while ((match = regex.exec(data)) !== null) {
    pixels.push({
        row: parseInt(match[1]),
        col: parseInt(match[2]),
        color: match[3]
    });
}

console.log(pixels);
```

### 颜色统计
```javascript
// 统计颜色使用频率
function analyzeColors(pixelData) {
    const colorMap = new Map();
    
    pixelData.forEach(pixel => {
        const count = colorMap.get(pixel.color) || 0;
        colorMap.set(pixel.color, count + 1);
    });
    
    // 按使用次数排序
    return Array.from(colorMap.entries())
        .sort((a, b) => b[1] - a[1]);
}
```

### 图案识别
```javascript
// 识别连续的像素块
function findBlocks(pixelData) {
    const blocks = [];
    const visited = new Set();
    
    pixelData.forEach(pixel => {
        if (!visited.has(`${pixel.row},${pixel.col}`)) {
            const block = expandBlock(pixel, pixelData, visited);
            blocks.push(block);
        }
    });
    
    return blocks;
}
```

## 📋 数据处理建议

### 最佳实践
1. **保存数据**: 将导出的数据保存为 `.txt` 文件
2. **版本控制**: 为不同版本的设计保存不同的导出文件
3. **添加注释**: 在导出的文件中添加你的注释
4. **数据验证**: 确保导出的数据完整且正确

### 文件命名建议
```
pixel-art-名称-日期.txt
示例:
- pixel-art-cat-2025-11-05.txt
- pixel-art-logo-v1.txt
- pixel-art-icon-final.txt
```

## ⚠️ 注意事项

### 数据量
- 大型图像（接近最大网格大小）可能生成大量数据
- 建议: 40x40 网格填满时约 1600 行数据

### 性能
- 导出操作是即时的
- 即使是最大的网格（40x40）也能快速处理
- 复制到剪贴板可能在数据量大时稍慢

### 兼容性
- ✅ 所有现代浏览器
- ✅ 支持剪贴板 API
- ✅ 备用复制方法（旧浏览器）

## 🎯 工作流程建议

### 完整工作流
```
1. 设计 → 在 Pixel Art Mode 中创作
2. 导出 → 点击 EXPORT PIXEL DATA
3. 保存 → 复制并保存为文本文件
4. 记录 → 添加设计说明
5. 重用 → 使用数据重建或分析
```

### 团队协作
```
设计师 → 创建像素艺术 → 导出数据
   ↓
开发者 → 读取数据 → 实现代码
   ↓
测试员 → 验证数据 → 确认准确性
```

## 🚀 未来增强

计划中的功能：
- [ ] 支持 CSV 格式导出
- [ ] 支持 JSON 格式导出
- [ ] 支持 XML 格式导出
- [ ] 颜色分组导出
- [ ] 按区域导出
- [ ] 包含时间戳
- [ ] 自动文件下载

## ❓ 常见问题

### Q: 空画布会导出什么？
**A**: 显示"画布为空"的消息，不会生成像素列表。

### Q: 导出的顺序是什么？
**A**: 从左到右，从上到下，按行优先顺序。

### Q: 可以导出为文件吗？
**A**: 当前版本复制到剪贴板，你可以粘贴到文本编辑器并保存。

### Q: 坐标是从 0 还是 1 开始？
**A**: 显示给用户的坐标从 1 开始（人类友好）。

### Q: 支持透明像素吗？
**A**: 只导出有颜色的像素，透明/空白像素会被跳过。

### Q: 数据格式可以自定义吗？
**A**: 当前使用固定格式，未来版本可能支持自定义。

## 🎉 开始使用

### 快速开始
```bash
1. 启动应用: ./start.sh
2. 进入 PIXEL ART MODE
3. 创建你的像素艺术
4. 点击 EXPORT PIXEL DATA
5. 点击 COPY PIXEL DATA
6. 粘贴到文本编辑器
7. 保存文件
```

---

**享受像素数据导出功能！** 🎨📊

