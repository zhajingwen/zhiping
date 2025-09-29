# Zhipin JSON Extractor

一个用于智联招聘网站（zhipin.com）的 Chrome 浏览器扩展，用于提取和显示页面中的 JSON-LD 数据更新时间。

## 功能特性

- 🎯 **智能提取**: 自动从智联招聘页面中提取 JSON-LD 数据
- 📅 **时间格式化**: 将 `upDate` 字段转换为易读的中文时间格式
- 🎨 **美观界面**: 采用现代化毛玻璃效果和科技感设计
- ⚡ **即时显示**: 页面加载完成后自动显示更新时间信息
- 🔍 **XPath 定位**: 使用 XPath 精确查找目标 JSON 数据

## 安装方法

### 开发者模式安装

1. 下载或克隆此项目到本地
2. 打开 Chrome 浏览器，进入 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目文件夹
6. 扩展安装完成

## 使用方法

1. 安装扩展后，访问智联招聘网站（www.zhipin.com）
2. 扩展会自动在页面加载完成后运行
3. 页面中央会弹出一个美观的弹框，显示职位信息的更新时间
4. 点击弹框右上角的 "×" 按钮可关闭弹框

## 技术实现

### 核心功能

- **JSON 提取**: 使用 XPath `//script[@type="application/ld+json"]` 定位 JSON-LD 脚本标签
- **时间解析**: 解析 JSON 中的 `upDate` 字段并格式化为中文时间格式
- **UI 渲染**: 动态创建弹框组件，采用毛玻璃效果和科技感设计

### 文件结构

```
zhipin/
├── manifest.json          # 扩展配置文件
├── content.js            # 内容脚本，核心功能实现
├── style.css             # 样式文件，UI 设计
├── icons/
│   └── icon.png          # 扩展图标
└── README.md             # 项目说明文档
```

### 技术栈

- **Manifest V3**: 使用最新的 Chrome 扩展 API
- **XPath**: 用于精确查找页面元素
- **CSS3**: 毛玻璃效果、动画和响应式设计
- **Google Fonts**: Orbitron 科技感字体

## 权限说明

此扩展仅请求以下权限：
- `scripting`: 用于在目标页面注入内容脚本

## 兼容性

- **浏览器**: Chrome 88+ (支持 Manifest V3)
- **网站**: 智联招聘 (www.zhipin.com)
- **操作系统**: Windows, macOS, Linux

## 开发说明

### 本地开发

1. 修改代码后，在 `chrome://extensions/` 页面点击扩展的"刷新"按钮
2. 重新访问智联招聘页面测试功能

### 自定义配置

如需修改 XPath 表达式或时间格式，请编辑 `content.js` 文件中的相关代码：

```javascript
// 修改 XPath 表达式
const formattedDate = extractAndFormatDateFromJSON('//script[@type="application/ld+json"]');

// 修改时间格式
const formatted = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
```

## 更新日志

### v1.0 (当前版本)
- ✨ 初始版本发布
- 🎯 实现 JSON-LD 数据提取功能
- 🎨 添加现代化 UI 设计
- ⚡ 支持自动时间格式化显示

## 许可证

此项目仅供学习和研究使用。请遵守智联招聘网站的使用条款和相关法律法规。

## 贡献

欢迎提交 Issue 和 Pull Request 来改进此扩展。

## 联系方式

如有问题或建议，请通过 GitHub Issues 联系。