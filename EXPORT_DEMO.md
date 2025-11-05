# 像素数据导出 - 使用演示

## 🎯 快速演示

### 演示 1: 简单的红色方块

#### 步骤
```
1. 启动应用: ./start.sh
2. 点击 "PIXEL ART MODE"
3. 选择红色 (#FF0000) 从调色板
4. 选择 Block Square
5. 在画布中心点击
6. 点击 "EXPORT PIXEL DATA" 按钮
```

#### 输出示例
```
╔═══════════════════════════════════════════════════════╗
║           像素数据导出 / Pixel Data Export           ║
╠═══════════════════════════════════════════════════════╣
║  网格大小 Grid Size: 20x20
║  像素总数 Total Pixels: 4
╚═══════════════════════════════════════════════════════╝

格式: 第X行第Y列，颜色值
Format: Row X Column Y, Color
════════════════════════════════════════════════════════

   1. 第10行第10列，颜色: #FF0000
      Row 10 Column 10, Color: #FF0000

   2. 第10行第11列，颜色: #FF0000
      Row 10 Column 11, Color: #FF0000

   3. 第11行第10列，颜色: #FF0000
      Row 11 Column 10, Color: #FF0000

   4. 第11行第11列，颜色: #FF0000
      Row 11 Column 11, Color: #FF0000


════════════════════════════════════════════════════════
导出完成！Export Complete!
点击下方按钮复制数据 / Click button below to copy data
```

### 演示 2: 彩虹线条

#### 步骤
```
1. 红色 + Block I → 在第5行点击
2. 橙色 + Block I → 在第5行旁边点击
3. 黄色 + Block I → 继续点击
4. 点击 "EXPORT PIXEL DATA"
```

#### 输出示例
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

   1. 第 5行第 5列，颜色: #FF0000
      Row  5 Column  5, Color: #FF0000

   2. 第 6行第 5列，颜色: #FF0000
      Row  6 Column  5, Color: #FF0000

   3. 第 7行第 5列，颜色: #FF0000
      Row  7 Column  5, Color: #FF0000
   
   ...

   6. 第 5行第 6列，颜色: #FFA500
      Row  5 Column  6, Color: #FFA500

   ...

  11. 第 5行第 7列，颜色: #FFFF00
      Row  5 Column  7, Color: #FFFF00
```

### 演示 3: 使用 GitHub Cat 图案

#### 步骤
```
1. 进入 PIXEL ART MODE
2. 选择 "Decorative Patterns"
3. 点击 "GitHub Cat"
4. 在画布上点击绘制
5. 点击 "EXPORT PIXEL DATA"
```

#### 输出示例
```
╔═══════════════════════════════════════════════════════╗
║           像素数据导出 / Pixel Data Export           ║
╠═══════════════════════════════════════════════════════╣
║  网格大小 Grid Size: 20x20
║  像素总数 Total Pixels: 85
╚═══════════════════════════════════════════════════════╝

格式: 第X行第Y列，颜色值
Format: Row X Column Y, Color
════════════════════════════════════════════════════════

   1. 第 5行第 8列，颜色: #000000
      Row  5 Column  8, Color: #000000

   2. 第 5行第15列，颜色: #000000
      Row  5 Column 15, Color: #000000

   3. 第 6行第 7列，颜色: #000000
      Row  6 Column  7, Color: #000000

   4. 第 6行第 8列，颜色: #666666
      Row  6 Column  8, Color: #666666
   
   ... (共 85 个像素)
```

## 📊 数据分析示例

### Python 脚本示例

#### 读取和解析数据
```python
import re

# 读取导出的数据
data = """
   1. 第 1行第 1列，颜色: #FF0000
      Row  1 Column  1, Color: #FF0000
   
   2. 第 1行第 2列，颜色: #00FF00
      Row  1 Column  2, Color: #00FF00
"""

# 解析数据
pattern = r'第\s*(\d+)行第\s*(\d+)列，颜色:\s*(#[0-9A-Fa-f]{6})'
pixels = []

for match in re.finditer(pattern, data):
    pixels.append({
        'row': int(match.group(1)),
        'col': int(match.group(2)),
        'color': match.group(3)
    })

print(f"Total pixels: {len(pixels)}")
print(pixels)
```

#### 颜色统计
```python
from collections import Counter

# 统计颜色使用次数
colors = [p['color'] for p in pixels]
color_count = Counter(colors)

print("Color usage:")
for color, count in color_count.most_common():
    print(f"  {color}: {count} pixels")
```

#### 重建图像
```python
# 创建空白画布
grid_size = 20
canvas = [[None for _ in range(grid_size)] for _ in range(grid_size)]

# 填充像素
for pixel in pixels:
    row = pixel['row'] - 1  # 转换为 0-based
    col = pixel['col'] - 1
    canvas[row][col] = pixel['color']

# 显示画布
for row in canvas:
    for cell in row:
        if cell:
            print('█', end='')
        else:
            print(' ', end='')
    print()
```

### JavaScript 脚本示例

#### 解析数据
```javascript
// 解析导出的数据
function parsePixelData(dataText) {
    const regex = /第\s*(\d+)行第\s*(\d+)列，颜色:\s*(#[0-9A-Fa-f]{6})/g;
    const pixels = [];
    let match;
    
    while ((match = regex.exec(dataText)) !== null) {
        pixels.push({
            row: parseInt(match[1]),
            col: parseInt(match[2]),
            color: match[3]
        });
    }
    
    return pixels;
}

// 使用示例
const data = `导出的数据...`;
const pixels = parsePixelData(data);
console.log(`解析到 ${pixels.length} 个像素`);
```

#### 颜色分析
```javascript
// 分析颜色使用
function analyzeColors(pixels) {
    const colorMap = new Map();
    
    pixels.forEach(p => {
        const count = colorMap.get(p.color) || 0;
        colorMap.set(p.color, count + 1);
    });
    
    // 转换为数组并排序
    return Array.from(colorMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([color, count]) => ({
            color,
            count,
            percentage: (count / pixels.length * 100).toFixed(2) + '%'
        }));
}

// 使用
const analysis = analyzeColors(pixels);
console.table(analysis);
```

#### 生成 JSON
```javascript
// 转换为 JSON 格式
function toJSON(pixels, gridSize) {
    return JSON.stringify({
        metadata: {
            gridSize: gridSize,
            totalPixels: pixels.length,
            exportDate: new Date().toISOString()
        },
        pixels: pixels
    }, null, 2);
}

// 使用
const json = toJSON(pixels, 20);
console.log(json);
```

## 🎨 实际应用案例

### 案例 1: Logo 设计备份

```
场景: 设计了一个公司 logo

步骤:
1. 在 Pixel Art Mode 创建 logo
2. 导出像素数据
3. 保存为 logo-v1.txt
4. 继续修改设计
5. 导出为 logo-v2.txt
6. 对比两个版本的差异
```

### 案例 2: 游戏角色数据

```
场景: 创建游戏角色精灵

步骤:
1. 绘制角色（如 16x16）
2. 导出像素数据
3. 转换为游戏引擎格式
4. 在游戏中使用

示例代码:
const characterData = [
    [1, 1, '#FF0000'],
    [1, 2, '#FF0000'],
    // ...
];
```

### 案例 3: 教学演示

```
场景: 教授像素艺术课程

步骤:
1. 创建示例图案
2. 导出像素数据
3. 分享给学生
4. 学生可以准确重建
5. 对比学习效果
```

## 🔄 工作流集成

### 设计到代码流程
```
设计阶段:
1. Pixel Art Mode 创作
2. 实时预览效果
3. 调整和优化

导出阶段:
4. 点击 EXPORT PIXEL DATA
5. 复制数据
6. 保存为文件

开发阶段:
7. 读取像素数据
8. 转换为代码格式
9. 集成到项目

测试阶段:
10. 验证数据准确性
11. 确认视觉效果
12. 完成交付
```

### 版本管理
```
project/
├── designs/
│   ├── logo-v1.txt         (第一版导出数据)
│   ├── logo-v2.txt         (第二版导出数据)
│   └── logo-final.txt      (最终版本)
├── src/
│   └── logo.js             (转换后的代码)
└── assets/
    └── logo.png            (导出的图片)
```

## 💡 专业技巧

### 技巧 1: 差异对比
```bash
# 使用 diff 命令对比两个版本
diff logo-v1.txt logo-v2.txt

# 查看具体变化
```

### 技巧 2: 数据压缩
```javascript
// 压缩连续相同颜色的像素
function compress(pixels) {
    const compressed = [];
    let current = null;
    
    pixels.forEach(p => {
        if (current && 
            current.color === p.color && 
            current.row === p.row && 
            current.endCol === p.col - 1) {
            current.endCol = p.col;
        } else {
            if (current) compressed.push(current);
            current = {
                row: p.row,
                startCol: p.col,
                endCol: p.col,
                color: p.color
            };
        }
    });
    if (current) compressed.push(current);
    
    return compressed;
}
```

### 技巧 3: 颜色替换
```javascript
// 批量替换颜色
function replaceColor(pixels, oldColor, newColor) {
    return pixels.map(p => ({
        ...p,
        color: p.color === oldColor ? newColor : p.color
    }));
}

// 示例: 将红色替换为蓝色
const updated = replaceColor(pixels, '#FF0000', '#0000FF');
```

## 🎓 学习资源

### 数据格式学习
- CSV 格式转换
- JSON 数据处理
- XML 结构化数据
- 正则表达式解析

### 编程语言示例
提供了 Python 和 JavaScript 的解析示例
可以轻松改写为其他语言

### 最佳实践
- 数据验证
- 错误处理
- 性能优化
- 可维护性

## 🎉 总结

像素数据导出功能让你能够:
- ✅ 精确记录每个像素的位置和颜色
- ✅ 轻松备份和恢复设计
- ✅ 将艺术转换为代码
- ✅ 进行数据分析
- ✅ 与团队协作

**立即尝试这个强大的功能！** 🚀

---

**相关文档**:
- [PIXEL_DATA_EXPORT.md](PIXEL_DATA_EXPORT.md) - 完整使用指南
- [QUICK_START.md](QUICK_START.md) - 快速开始
- [README.md](README.md) - 项目主文档

