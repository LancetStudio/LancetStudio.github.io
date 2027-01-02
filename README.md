# Lancet Studio

Lancet Studio（柳叶刀科技工作室）官方网站静态源码，采用零依赖 Node.js 24 构建并自动部署至 GitHub Pages。视觉系统采用品牌 Logo 蓝（`#3478F6`）与纯净扁平卡片（Flat Modular Cards）架构：无阴影、无渐变、统一 1px 细线卡片与柔和画布层次，支持中英文切换与跟随系统 / 浅色 / 深色三态外观，不依赖 Ghost 服务或任何 API 密钥。

## 本地使用

需要 Node.js 24 或更新版本，无需安装第三方依赖：

```sh
npm run check
npm run preview
```

本地预览地址为 `http://127.0.0.1:4173`（可通过 `PORT` 修改，仅监听本机）。

## 目录结构

- `src/pages.json`：页面清单、路径与更新时间。
- `src/pages/`、`src/heads/`：各页面正文与元信息（使用 `{{ORIGIN}}` 占位符，构建时按 `SITE_URL` / `CUSTOM_DOMAIN` 注入）。
- `src/layout.html`：统一页头、浮窗导航胶囊、多栏页脚与三态外观切换器。
- `public/assets/css/siwei-style.css`：对齐 `siwei.li` 的色彩令牌、自托管 `DM Sans` 字体、视觉层次、暗色适配与原生截图灯箱样式。
- `public/assets/js/theme.js`：中英文双语切换、三态外观切换、目录跟随、移动端菜单与截图灯箱。
- `src/redirects.json`：旧链接跳转映射（构建时生成 GitHub Pages 原生静态跳转页）。
- `src/feed.xml`、`src/llms.txt`、`src/llms-full.txt`：RSS 订阅与 AI 文档索引。

## GitHub Pages 与自定义域名

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会先运行 `npm run check`（检查页面、图片扩展名与魔数一致性、JSON-LD / LLM 文档 / 内部链接与锚点、双语翻译键、JS 语法、疑似密钥及 Ghost 残留），通过后自动发布 `dist/` 到 GitHub Pages。

- **预览阶段（未设置 `CUSTOM_DOMAIN`）**：发布至 `https://lancetstudio.github.io`，工作流自动启用 `PREVIEW=1`（输出 `noindex,nofollow` 与 `Disallow: /`），防止与正式域名 `lancet.studio` 重复收录。
- **切换至正式域名 `lancet.studio`**：
  1. 在仓库 Variables 中设置 `CUSTOM_DOMAIN=lancet.studio`（构建脚本将自动推导 `https://lancet.studio`、生成 `CNAME` 并关闭 `PREVIEW`）。
  2. 在 Cloudflare DNS 更新 `lancet.studio` / `www.lancet.studio` 网站解析（不影响 Fastmail 邮件记录），并建议配置两条 301 Redirect Rule：`/shuttermap-privacy/*` → `/privacy/shuttermap/` 与 `/rss/` → `/rss.xml`（兼容传统 RSS 阅读器）。

## 版权与商标声明

Copyright © 2026–2027 Lancet Studio. All Rights Reserved. 本仓库中的 **Lancet Studio** 名称与图形 Logo、旗下产品名、官方应用图标、截图与网站文案均保留全部权利，公开托管仅用于 GitHub Pages 部署，不授予任何第三方复用或冒充官方的许可，详见 [TRADEMARKS.md](TRADEMARKS.md)。
