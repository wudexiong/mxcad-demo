---
id: view-size-cad-unit-pitfall
title: 视图尺寸转 CAD：getViewWidth()/getViewHeight() 像素 + viewCoordLong2Cad 换算 + 引导线到视图边缘 — 踩坑记录
domain: pitfalls
related: [view-size-cad-unit]
---

# 视图尺寸转 CAD：getViewWidth()/getViewHeight() 像素 + viewCoordLong2Cad 换算 + 引导线到视图边缘 — 踩坑记录

> 知识点 `view-size-cad-unit` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
