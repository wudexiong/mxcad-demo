---
id: canvas-region-image-data-pitfall
title: 区域截图：createCanvasImageData(cb, {width, height, range_pt1, range_pt2}) 回调收 imageData — 踩坑记录
domain: pitfalls
related: [canvas-region-image-data]
---

# 区域截图：createCanvasImageData(cb, {width, height, range_pt1, range_pt2}) 回调收 imageData — 踩坑记录

> 知识点 `canvas-region-image-data` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
