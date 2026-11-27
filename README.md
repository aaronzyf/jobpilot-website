# jobpilot 官网

Jobpilot 的产品官网，Astro 静态站点，单页结构。

## 运行

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # 输出到 dist/
```

依赖 esbuild / sharp 的构建脚本需允许执行（`package.json` 的 `pnpm.onlyBuiltDependencies` 已声明）。

## 结构

```text
src/
├── data/site.ts        全部文案、区块配置与图片路径
├── layouts/Base.astro  文档头、元信息、滚动与入场脚本
├── components/         导航、Hero、链路、功能块、界面、FAQ、下载、页脚
├── pages/index.astro   单页组装
└── styles/             设计令牌 + 基础样式 + 组件 + 区块样式
public/screenshots/      产品实拍截图（源文件在仓库根 screenshots/）
```

改文案或换图只动 `src/data/site.ts`；新增一节在 `components/` 加组件、`index.astro` 里挂上。

## 素材

页面只用真实产品截图，来源为仓库根目录 `screenshots/` 的中英、明暗版本，已复制到 `public/screenshots/` 并用语义化文件名命名。示例数据界面在页面上明确标注「示例数据」。
