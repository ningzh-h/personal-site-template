# 部署指南：GitHub Pages

> 模板仓库本身**不启用** GitHub Pages，也不包含会自动运行的工作流。需要部署时，按下面的步骤开启 Pages，再把 `docs/examples/deploy-pages.yml` 复制成正式工作流。

---

## 0. 先理解两件事

### 0.1 两种站点地址

| 类型 | 仓库名 | 地址 | base |
| --- | --- | --- | --- |
| 项目站点 | 任意，例如 `<repo>` | `https://<username>.github.io/<repo>/` | `/<repo>` |
| 用户站点 | `<username>.github.io` | `https://<username>.github.io/` | `/` |

本项目默认按**项目站点**配置。`astro.config.mjs` 从环境变量读取：

- `SITE_URL`：站点源地址，例如 `https://<username>.github.io`
- `BASE_PATH`：子路径，例如 `/<repo>`；用户站点写 `/`

示例工作流 `docs/examples/deploy-pages.yml` 会根据仓库名自动判断，不需要手改。

### 0.2 免费额度与可见性

- GitHub Free 的 Pages **只支持 public 仓库**；
- 即使仓库是私有的，Pages 站点本身也是公网可见的；
- 公开后内容可能被搜索引擎、Wayback、fork 长期保留。

发布前务必看 [发布前检查清单](发布前检查清单.md)。

---

## 1. 本地准备

```bash
# 在项目目录
npm install
npm run check
npm run build
npm run check:links
```

如果 `check:links` 报「缺少 base 前缀」，说明有链接写成了裸 `/` 路径，按提示补 `withBase()`（组件里）或改成根路径由 Markdown 插件处理（文章里）。

确认 `dist/` 能正常打开后，再进入下一步。

---

## 2. 创建 GitHub 仓库并推送

1. 在 GitHub 新建仓库，例如 `<repo>`；
   - 选择 **Public**（免费 Pages 必需）；
   - **不要**勾选初始化 README / .gitignore / License（本地已有）。
2. 本地初始化并推送（如果还没有 git 仓库）：

```bash
git init -b main
git add .
git commit -m "chore: 初始化个人站点"
git remote add origin https://github.com/<你的用户名>/<repo>.git
git push -u origin main
```

> 如果仓库名不是 `<repo>`，把上面的地址和仓库名一起改掉。工作流会自动使用实际仓库名作为 base。

---

## 3. 开启 GitHub Pages 并安装工作流

模板仓库默认不会部署 Pages。示例工作流放在 `docs/examples/deploy-pages.yml`，需要时再复制到 `.github/workflows/deploy.yml`。

1. 打开仓库 **Settings → Pages**；
2. 在 **Build and deployment → Source** 选择 **GitHub Actions**；
3. 在本地安装示例工作流并推送：

```bash
mkdir -p .github/workflows
cp docs/examples/deploy-pages.yml .github/workflows/deploy.yml
git add .github/workflows/deploy.yml
git commit -m "ci: 启用 GitHub Pages 部署"
git push
```

4. 回到 **Actions** 标签，等待 `Deploy to GitHub Pages` 工作流完成；
5. 完成后页面顶部会显示站点地址，通常是：
   `https://<username>.github.io/<repo>/`

先开启 Pages 再推送工作流，可以避免第一次运行因 Pages 未开启而失败。第一次部署可能需要 1–10 分钟。之后每次 push 到 `main` 都会自动重新构建。

### 3.1 工作流做了什么

示例工作流 `docs/examples/deploy-pages.yml`：

1. `npm ci` 安装依赖；
2. 计算 `BASE_PATH` 与 `SITE_URL`；
3. `npm run build`；
4. 上传 `dist/` 为 Pages artifact；
5. 用 `actions/deploy-pages` 发布。

工作流使用的版本（2026-11）：`actions/checkout@v7`、`actions/setup-node@v7`、`actions/upload-pages-artifact@v5`、`actions/deploy-pages@v5`。GitHub 以后如果弃用旧版本，改这几行即可。

### 3.2 用仓库变量覆盖

如果仓库名判断不适用（例如自定义域名），在 **Settings → Secrets and variables → Actions → Variables** 新建：

| 变量 | 示例 | 说明 |
| --- | --- | --- |
| `BASE_PATH` | `/` | 覆盖自动计算的子路径 |
| `SITE_URL` | `https://your-domain.com` | 覆盖 canonical / RSS / sitemap 的源地址 |

工作流里写的是 `${{ vars.BASE_PATH || steps.cfg.outputs.base }}`，变量为空时自动回退。

> 修改变量后需要重新运行一次工作流（Actions → 选中运行 → Re-run all jobs，或再 push 一次）。

---

## 4. 用户站点（`<username>.github.io`）

如果你想把仓库命名为 `<username>.github.io`：

1. 仓库名必须是 `<username>.github.io`（全小写）；
2. 工作流会自动把 base 设为 `/`；
3. 地址是 `https://<username>.github.io/`。

用户站点和项目站点可以同时存在，互不影响。

---

## 5. 自定义域名

1. 在 **Settings → Pages → Custom domain** 填入域名；
2. 在 DNS 服务商添加记录：
   - 根域名：`A` 记录指向 GitHub Pages 的 IP（见 GitHub 文档），或使用 `ALIAS/ANAME`；
   - `www` 子域：`CNAME` 指向 `<username>.github.io`；
3. 在 `public/` 下新建 `CNAME` 文件，内容只有一行域名，例如：

```
your-domain.com
```

4. 在仓库变量里设置 `SITE_URL=https://your-domain.com`、`BASE_PATH=/`；
5. 回到 Pages 勾选 **Enforce HTTPS**，等待证书签发（可能几分钟到几小时）。

> 用自定义域名后，站点在根路径，所有 `/repo/` 前缀都不需要了，所以 `BASE_PATH` 必须是 `/`。

---

## 6. 本地模拟「部署在子路径」

在项目根目录运行：

```bash
export BASE_PATH='/<repo>'
export SITE_URL='https://<username>.github.io'
npm run build
npm run check:links
npm run preview
```

然后访问 <http://127.0.0.1:4321/<repo>/>。

不设置这两个变量时，本地就是根路径（`/`），方便日常开发。

---

## 7. 不想公开仓库怎么办

GitHub Free 不支持私有仓 Pages。可选：

| 方案 | 免费私有仓 | 说明 |
| --- | --- | --- |
| GitHub Pro | ✅ | 私有仓也能开 Pages，但站点仍公开 |
| Cloudflare Pages | ✅ | 连接私有仓，构建命令 `npm run build`，输出目录 `dist`；自动识别 Astro |
| Netlify | ✅ | 同上 |
| Vercel | ✅ | 同上；静态站免费额度足够 |

用 Cloudflare Pages / Netlify 时：

- 一般不需要设置 `BASE_PATH`（默认部署在根路径）；
- 设置环境变量 `SITE_URL=https://<你的域名>`；
- 构建命令 `npm run build`，输出目录 `dist`；
- 如果部署在子路径，仍需设置 `BASE_PATH`。

---

## 8. 国内访问

GitHub Pages 在中国大陆的访问速度不稳定，常见现象是首屏慢、偶发超时。可选：

1. 给自定义域名套 Cloudflare（免费），并设置合理的缓存；
2. 用 Cloudflare Pages / Netlify 部署；
3. 使用国内云厂商的静态托管（需要域名备案）；
4. 保留 GitHub 作为唯一源，部署到其他平台作为镜像。

---

## 9. 日常更新流程

```bash
# 1. 写内容（src/content/...）
# 2. 本地预览
npm run dev

# 3. 提交并推送
git add .
git commit -m "post: 新文章标题"
git push
```

安装过部署工作流后，推送会自动构建并发布，通常 1–3 分钟。

建议：

- 一次提交只做一件事（一篇文章、一次样式调整）；
- 大改版前先本地 `npm run build` + `npm run check:links`；
- 重要内容在私有仓或本地留一份备份。

---

## 10. 常见问题

**页面白屏 / 样式全丢 / 图片 404**

90% 是 base 配错。打开浏览器开发者工具看请求路径：

- 应该是 `https://<username>.github.io/<repo>/_astro/...`
- 如果是 `https://<username>.github.io/_astro/...`，说明构建时 `BASE_PATH` 没生效。

检查 Actions 日志里的 `Resolve site and base path` 步骤和构建环境变量。

**Actions 构建失败**

- `npm ci` 失败：确认 `package-lock.json` 已提交，本地 Node 版本 ≥ 22.23.4；
- 类型检查失败：本地跑 `npm run check` 先修；
- 构建内存不足：一般不会，静态站很小。

**Pages 一直显示 404**

- Settings → Pages → Source 是否选了 **GitHub Actions**；
- 仓库是否是 public（Free 账户）；
- 是否已把 `docs/examples/deploy-pages.yml` 复制为 `.github/workflows/deploy.yml`；
- Actions 是否成功完成（不是黄色/红色）；
- 等待几分钟，Pages 有缓存。

**自定义域名 HTTPS 一直 pending**

- DNS 是否生效（`nslookup your-domain.com`）；
- `public/CNAME` 内容是否只有域名；
- 取消再重新勾选 Enforce HTTPS。

**改了内容但线上没变**

- 看 Actions 是否触发（push 到 `main` 才会触发）；
- 浏览器强刷（Ctrl+F5）；
- GitHub Pages 有 CDN 缓存，等几分钟。

**用了中文标签，标签页打不开**

当前实现依赖静态路由对中文的编码处理。如果遇到 404，先确认本地 `npm run build` + `npm run preview` 能打开；仍有问题可以改成 `/blog/?tag=` 的客户端筛选（需要改 `src/pages/blog/tags/`）。

---

## 11. 部署前最后一步

- [ ] 已阅读 [发布前检查清单](发布前检查清单.md)
- [ ] 已确认没有隐私、密钥、第三方版权内容
- [ ] 本地 `npm run build` + `npm run check:links` + `npm run test:e2e` 通过
- [ ] 已决定仓库公开范围（公开仓 / 私有仓 + Cloudflare）
- [ ] 已决定内容与代码许可证

准备好了再推送。公开之后，撤回的成本远高于发布前多花十分钟检查。
