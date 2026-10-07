# Lancet Studio

`lancet.studio` 的静态网站源码。页面内容、主题样式和图片从现有线上网站迁移，保留产品介绍、隐私说明、中英文切换与原有链接。构建和访问均不依赖 Ghost 服务或 API 密钥。

## 本地使用

需要 Node.js 24 或更新版本，无需安装依赖。

```sh
npm run check
npm run preview
```

本地预览地址为 `http://127.0.0.1:4173`。`PORT` 可修改本地端口。预览服务器仅监听本机。

## 编辑与构建

`src/pages.json` 定义页面路径和源文件。`src/pages/` 保存页面正文，`src/heads/` 保存各页面的标题与元信息，`src/layout.html` 保存共同页头和页脚。`public/assets/js/theme.js` 保存中英文翻译和界面交互；修改带 `data-i18n` 的文字时，同步核对对应的中文与英文翻译。`public/` 保存浏览器直接使用的主题资源和图片。`src/redirects.json` 保留旧链接的 301 跳转；RSS 内容保存在 `src/feed.xml`。

修改后执行 `npm run check`。检查覆盖页面和资源是否完整、内部链接与锚点、中英文翻译键、JavaScript 语法、文件大小、疑似密钥和 Ghost 运行依赖。构建结果位于 `dist/`，不提交构建目录。

默认正式域名为 `https://lancet.studio`。临时域名构建可设置 `SITE_URL=https://example.pages.dev PREVIEW=1`；`PREVIEW=1` 为所有页面与响应添加禁止搜索引擎收录的标记。正式构建不要设置 `PREVIEW=1`。

## Cloudflare Pages 设置

GitHub 仓库可以保持私有。使用 Pages 的 Git 集成时，构建命令为 `npm run check`，输出目录为 `dist`，Node.js 版本为 `24`。GitHub 工作流只执行构建与检查；发布由单独的 Pages 项目设置决定。

迁移验收与域名切换是独立步骤。上线前需检查真实预览站点的页面、移动布局、语言切换、下载入口及隐私链接。域名、邮箱与网站托管各自独立；迁移网站不需要改动邮箱。域名切换前确认具体 DNS 改动并取得用户授权。
