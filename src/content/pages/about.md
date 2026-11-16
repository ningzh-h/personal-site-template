---
title: 关于这个模板
description: 这个模板包含什么、怎么开始写。
---

这是一个用 **Astro + Markdown** 写的个人站点模板。

## 包含

- **博客**：文章流、标签、归档、右侧目录、文件夹分组
- **笔记**：任意层级目录、可展开侧边栏、右侧本页目录、PDF 导出
- **书影音**：分类介绍、文件夹分组、卡片 / 书籍视图
- **卡片**：短文本集合，支持子目录
- **首页 / 关于**：Markdown 页面，正文在 `src/content/pages/`
- **其他**：搜索、暗色模式、颜色主题、RSS、sitemap、404

## 开始

1. 改 `src/site.config.ts` 的名字、头像和社交链接；
2. 改 `src/content/pages/home.md` 和 `about.md`；
3. 在 `src/content/blog/` 写第一篇文章；
4. 运行 `npm run dev`，或 Windows 下双击 `start.bat`。

## 内容目录

```
src/content/
├── blog/
├── notes/
├── recreation/
├── cards/
└── pages/
```

每个目录的具体写法见 `docs/写作与内容规范.md`。

## 部署

推送到 GitHub 后，在仓库 Settings → Pages 里选择 GitHub Actions。详细步骤见 `docs/部署指南-GitHub-Pages.md`。

## 许可证

MIT。可以自由使用、修改和再发布。
