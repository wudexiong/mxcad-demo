---
id: raster-image-clip-boundary-pitfall
title: 光栅图像裁剪：McDbRasterImage setClipBoundary(kPoly/点数组) + setClip(true) + clipBoundary() 回读 — 踩坑记录
domain: pitfalls
related: [raster-image-clip-boundary]
---

# 光栅图像裁剪：McDbRasterImage setClipBoundary(kPoly/点数组) + setClip(true) + clipBoundary() 回读 — 踩坑记录

> 知识点 `raster-image-clip-boundary` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
