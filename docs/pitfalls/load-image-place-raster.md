---
id: load-image-place-raster-pitfall
title: 图片加载与放置：loadImage 异步载图 + addImageDefine 注册定义 + McDbRasterImage 放置 — 踩坑记录
domain: pitfalls
related: [load-image-place-raster]
---

# 图片加载与放置：loadImage 异步载图 + addImageDefine 注册定义 + McDbRasterImage 放置 — 踩坑记录

> 知识点 `load-image-place-raster` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
