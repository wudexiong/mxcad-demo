---
id: curve-sampling-getSamplePoints-pitfall
title: 曲线离散：getSamplePoints(间距) 采样 → McDbPolyline.addVertexAt 构建折线 — 踩坑记录
domain: pitfalls
related: [curve-sampling-getSamplePoints]
---

# 曲线离散：getSamplePoints(间距) 采样 → McDbPolyline.addVertexAt 构建折线 — 踩坑记录

> 知识点 `curve-sampling-getSamplePoints` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
