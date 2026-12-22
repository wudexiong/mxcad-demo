---
id: polyline-closure-area-perimeter-pitfall
title: 闭合多段线：McDbPolyline.isClosed + getArea()/getLength()（闭合才有面积/周长） — 踩坑记录
domain: pitfalls
related: [polyline-closure-area-perimeter]
---

# 闭合多段线：McDbPolyline.isClosed + getArea()/getLength()（闭合才有面积/周长） — 踩坑记录

> 知识点 `polyline-closure-area-perimeter` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
