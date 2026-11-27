import { defineConfig } from 'astro/config';

// 官网第一阶段只做本地静态预览：无服务端、无数据库、无登录。
// 素材全部来自 public/，不依赖仓库外的相对路径。
export default defineConfig({
  build: {
    inlineStylesheets: 'auto',
  },
});
