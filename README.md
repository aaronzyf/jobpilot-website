# jobpilot 官网

Jobpilot 的产品官网，使用 Astro 静态输出，按 Figma 的八个中英、深浅色、桌面与移动端画板实现。

## 运行

```bash
pnpm install
pnpm dev      # http://localhost:4321/jobpilot-website/
pnpm build    # 输出到 dist/
```

依赖 esbuild / sharp 的构建脚本需允许执行（`package.json` 的 `pnpm.onlyBuiltDependencies` 已声明）。

## 结构

```text
src/
├── data/landing.ts     新版官网的中英文文案
├── layouts/Base.astro  语言、元信息、字体与主题持久化
├── components/         页面组装、导航、Hero、功能卡、流程、多档案、FAQ、页脚
├── pages/index.astro   中文首页 /
├── pages/en/           英文首页 /en/
└── styles/             设计令牌 + 基础样式 + 组件 + 区块样式
public/screenshots/      产品实拍截图（源文件在仓库根 screenshots/）
```

新版文案集中在 `src/data/landing.ts`；区块由 `src/components/Website.astro` 组装。主题颜色在 `tokens.css` 中定义，右上角和页脚均可切换主题；外观选择保存在本机，刷新或切换语言时继续生效。语言使用独立静态页面，因此关闭 JavaScript 仍可访问中英文内容和页面锚点。

## 素材

新版使用从 Figma 导出的三张原始产品截图：`figma-dashboard.png`、`figma-jobs.png`、`figma-interviews.png`，已保存在 `public/screenshots/`，不依赖临时 Figma 链接。手机端按画板裁切截图，产品界面在两种网页主题下均保持设计中的深色。Manrope 和 Noto Sans SC 使用 Google Fonts 加载，并提供系统字体回退。

原有 `src/data/site.ts` 与 `Gallery.astro` 保留为旧版内容参考，当前页面不引用。

## 下载页

中文 `/download/`，英文 `/en/download/`。页面沿用官网的深浅主题，切换语言时保持在下载页，主题选择继续生效。首页主按钮、顶部导航及页脚均可进入下载页。

安装包链接通过构建时环境变量配置：`PUBLIC_DOWNLOAD_MACOS_URL` 和 `PUBLIC_DOWNLOAD_WINDOWS_URL`。参考 `.env.example`；在本地 `.env` 或部署环境中填入实际安装包的 HTTP(S) 地址后，重新执行 `pnpm build` 即可启用对应系统的下载按钮。链接未配置时，页面显示“即将提供”，不生成无效下载链接；两个平台可以分别发布。

下载页文案和安装包地址读取位于 `src/data/downloads.ts`，页面组装位于 `src/components/DownloadPage.astro`。

首页与下载页共用 `HeroAtmosphere.astro` 的首屏光效：蓝紫色柔光与少量缓慢漂浮的粒子，随网页主题调整颜色。手机端减少粒子数量，系统设置“减少动态效果”时停止动画，装饰层不会遮挡鼠标或键盘操作。

## 部署

站点发布在 GitHub Pages 项目页：<https://aaronzyf.github.io/jobpilot-website/>。推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布；也可在 Actions 页面手动触发。

站点运行在 `/jobpilot-website/` 子路径下。所有页面链接和 `public/` 资源引用都通过 `src/lib/paths.ts` 添加站点前缀，本地开发时地址为 <http://localhost:4321/jobpilot-website/>。

安装包地址在 Actions 变量 `PUBLIC_DOWNLOAD_MACOS_URL` 与 `PUBLIC_DOWNLOAD_WINDOWS_URL` 中配置（Settings → Secrets and variables → Actions → Variables），配置后重新推送即可生效；未配置时下载页显示“即将提供”，不会生成无效链接。
