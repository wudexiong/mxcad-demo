---
id: viewcoord-cadcoord-convert-pitfall
title: 视区与 CAD 坐标互转：mxcad.viewCoord2Cad(pt) + cadCoord2View(pt) 返回 McGePoint3d — 踩坑记录
domain: pitfalls
related: [viewcoord-cadcoord-convert]
---

# 视区与 CAD 坐标互转：mxcad.viewCoord2Cad(pt) + cadCoord2View(pt) 返回 McGePoint3d — 踩坑记录

> 知识点 `viewcoord-cadcoord-convert` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
