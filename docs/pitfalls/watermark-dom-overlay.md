---
id: watermark-dom-overlay-pitfall
title: 水印：DOM 覆盖层叠在 mxdraw 画布上（非 CAD 实体）+ ResizeObserver 自适应重排 — 踩坑记录
domain: pitfalls
related: [watermark-dom-overlay]
---

# 水印：DOM 覆盖层叠在 mxdraw 画布上（非 CAD 实体）+ ResizeObserver 自适应重排 — 踩坑记录

> 知识点 `watermark-dom-overlay` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
