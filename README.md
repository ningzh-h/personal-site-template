# 个人主页模板

一直想做一个这样的个人主页，最近的 AI 已经能解决掉前端的很多问题了呢，于是 vibe coding 了一个这样的项目。

这是一个用 **Astro + Markdown** 写的个人站点模板：博客、笔记、书影音、卡片、搜索、暗色模式、颜色主题和 PDF 导出都已经接好，内容全部放在 `src/content/`。

这个仓库**不包含任何我的个人文章或真实经历**，只保留通用页面、语法测试和空的内容目录。可以直接改成自己的站点，也可以作为 GitHub Pages 模板使用。

## 功能

- **博客**：文章流、标签、归档、上下篇、右侧目录、按文件夹分组
- **笔记**：任意层级目录、可展开侧边栏、右侧本页 H2/H3 目录、打印 / PDF 导出
- **书影音**：分类介绍、文件夹分组、卡片视图 / 书籍视图
- **卡片**：短文本集合，支持子目录
- **首页 / 关于**：正文在 `src/content/pages/`，首页支持可选照片墙，昵称和头像在 `src/site.config.ts`
- **Markdown**：表格、任务列表、脚注、KaTeX 公式、`==高亮==`、`||剧透||`、`:::toggle[标题]` 折叠块、相对 `.md` 链接
- **全站**：搜索、暗色模式、颜色主题、RSS、sitemap、404、移动端抽屉

技术栈：**Astro 7 + TypeScript + Markdown/KaTeX + 原生 CSS/JS**。产物是纯静态 HTML。

## 快速开始

要求 Node.js ≥ 22.23.4。

```bash
npm install
npm run dev
```

打开 <http://127.0.0.1:4321>。

Linux / macOS 下也可以运行 `./start.sh`：首次会自动安装依赖，然后启动本地服务并尝试打开浏览器。

> 项目的 `.npmrc` 固定了 `legacy-peer-deps`、镜像 registry 和 `replace-registry-host`，避免 npm 12 因跨域名 tarball 报 `EALLOWREMOTE`。如果你的网络环境不同，改 `.npmrc` 里的 `registry` 即可。

## 第一次修改

1. **`src/site.config.ts`**：名字、标题、头像、GitHub、导航、列表页文案；
2. **`src/content/pages/home.md`**：首页正文和要显示的区块；
3. **`src/content/pages/about.md`**：关于页；
4. **`public/avatar.svg` / `favicon.svg` / `logo-v1.svg`**：换成自己的头像和图标；
5. 在 `src/content/blog/`、`notes/`、`recreation/`、`cards/` 里开始写内容。

首页的 `sections` 控制显示哪些自动区块：

```yaml
sections: [stats, notes, posts, cards, shelf]
```

## 目录结构

```
src/
├── site.config.ts        # 昵称、头像、导航、社交链接、列表页文案
├── content.config.ts     # 内容集合与 frontmatter 校验
├── content/
│   ├── blog/             # 博客；保留 test.md / empty.md
│   ├── notes/            # 笔记；任意层级目录
│   ├── recreation/       # 书影音；分类 + 文件夹分组
│   ├── cards/            # 卡片；可平铺或子目录
│   └── pages/            # 首页、关于页
├── layouts/              # 全站 / 博客 / 笔记 / 书影音布局
├── components/           # 顶栏、搜索、目录、卡片、首页区块
├── pages/                # 路由
├── lib/                  # 内容查询、分类、搜索、统计
├── plugins/              # Markdown 扩展插件
└── styles/               # 设计 token、全局样式、正文排版
docs/                     # 写作、设计、部署、发布检查
scripts/                  # 链接检查、PDF 导出、旧笔记导入、截图
public/                   # 头像、logo、图片
tests/e2e/                # Playwright 冒烟测试
```

## 写作

- 博客：`src/content/blog/<slug>.md`，也可以放进 `blog/tech/` 这样的子目录；
- 笔记：`src/content/notes/<note>/index.md`，子目录可以继续嵌套；
- 书影音：`src/content/recreation/<分类>/`，分类下可以放 `index.md` 和分组文件夹；
- 卡片：`src/content/cards/*.md` 或子目录；
- 首页 / 关于：`src/content/pages/`。

完整字段、文件名约定、Markdown 语法和导出方式见 [写作与内容规范](docs/写作与内容规范.md)。

模板自带：

- `src/content/blog/test.md`：全语法测试页；
- `src/content/blog/empty.md`：博客 frontmatter 模板（draft）；
- `src/content/notes/test/`：笔记多级目录、章节、相对链接和右侧目录演示；
- `src/content/notes/empty/`：笔记目录模板（draft）；
- `src/content/recreation/anime/01-测试分组/test.md`：书影音评分、作者、状态、标签、分组、外链演示；
- 同目录 `empty.md`：书影音模板（draft）；
- `src/content/cards/test.md`：卡片正文演示；
- `src/content/cards/empty.md`：卡片模板（draft）。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发（4321） |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 预览构建产物 |
| `npm run check` | Astro + TypeScript 类型检查 |
| `npm run check:links` | 检查构建后的内部链接 |
| `npm run test:e2e` | Playwright 冒烟测试 |
| `npm run export:notes` | 把全部笔记导出为 PDF + zip 到 `exports/` |
| `npm run screenshots` | 截图到 `docs/screenshots/`（需先启动 dev） |
| `npm run import:note -- <源文件> <slug> --dry-run` | 导入旧笔记（先预览） |

> Playwright 相关命令（`test:e2e`、PDF 导出、截图）默认使用自带的 Chromium，首次运行前执行 `npx playwright install chromium`；也可以用 `PLAYWRIGHT_CHANNEL` / `PW_CHANNEL` 指定系统浏览器。

## 部署到 GitHub Pages（可选）

模板仓库本身不启用 Pages，也不会自动部署。需要时按下面步骤安装示例工作流：

1. Settings → Pages → Source 选择 **GitHub Actions**；
2. 复制示例工作流并推送：

```bash
mkdir -p .github/workflows
cp docs/examples/deploy-pages.yml .github/workflows/deploy.yml
git add .github/workflows/deploy.yml
git commit -m "ci: 启用 GitHub Pages 部署"
git push
```

3. 之后每次 push 到 `main` 自动构建发布。

项目站点使用 `/<仓库名>/` 作为 base，用户站点 `<用户名>.github.io` 使用 `/`，工作流会自动判断。详细步骤见 [部署指南](docs/部署指南-GitHub-Pages.md)。

## 隐私

这是一个静态站点。部署到 GitHub Pages 后所有人默认都能访问，仓库公开时 Markdown 源文件也能看到。

- 不要放真实姓名、学校、住址、邮箱、带定位的照片；
- 上传照片前去掉 EXIF；
- `draft: true` 只是不在页面显示，不是加密；
- 真正私密的内容请放私有仓或需要登录的托管。

## 许可证

[MIT](LICENSE)。可以自由使用、修改和再发布。
