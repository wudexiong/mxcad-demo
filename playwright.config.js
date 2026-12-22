// playwright.config.js — MxCAD 汇总仓库端到端测试（浏览器渲染）
// 服务 dist/（vite preview，需先 npm run build），断言 mxcad 画布 + 全部功能按钮接线。
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 120000,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:4173",
    headless: true,
    viewport: { width: 1280, height: 800 },
    // mxcad WASM 用 SwiftShader（软件 WebGL），headless 可渲染
    launchOptions: { args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
