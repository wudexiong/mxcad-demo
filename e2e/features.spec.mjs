// e2e/features.spec.mjs — 端到端：验证 MxCAD 画布渲染 + 所有功能模块按钮接线可用。
// 目标：证明汇总仓库真实可运行（mxcad 画布挂载、每个功能模块一个可用按钮、无 JS 崩溃）。
// 依赖：src/demo.ts 在 setupDemo 里暴露 window.__MXCADE2E__ = { features: [ids...] }。
import { test, expect } from "@playwright/test";

test("mxcad 画布渲染 + 全功能按钮接线 + 无页面错误", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (e) => pageErrors.push(String(e.message)));

  await page.goto("/");

  // ① mxcad 查看器画布挂载（MxCADView.create() 真实创建）
  const canvas = page.locator("#mxcad-viewer canvas").first();
  await expect(canvas).toBeVisible({ timeout: 60000 });
  const box = await canvas.boundingBox();
  expect(box.width).toBeGreaterThan(100);
  expect(box.height).toBeGreaterThan(100);

  // ② 功能清单自省（setupDemo 暴露，证明所有模块已接线）
  await page.waitForFunction(() => Array.isArray(window.__MXCADE2E__?.features), { timeout: 30000 });
  const features = await page.evaluate(() => window.__MXCADE2E__.features);
  expect(features.length).toBeGreaterThan(0);

  // ③ 每个功能对应一个可见按钮（data-feature 精确断言）
  for (const id of features) {
    const btn = page.locator(`#toolbar button[data-feature="${id}"]`);
    await expect(btn).toBeVisible({ timeout: 30000 });
    expect((await btn.textContent()).trim().length).toBeGreaterThan(0);
  }
  // 按钮总数与清单一致（无多余/缺失）
  await expect(page.locator("#toolbar button")).toHaveCount(features.length);

  // ④ 无 JS 崩溃
  expect(pageErrors).toEqual([]);
});
