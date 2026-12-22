---
id: polyline-vertex-access-pitfall
title: 多段线顶点遍历：numVerts() + getPointAt(i)（顶点坐标，返回 {val,ret}）+ getBulgeAt(i)（顶点鼓度） — 踩坑记录
domain: pitfalls
related: [polyline-vertex-access]
---

# 多段线顶点遍历：numVerts() + getPointAt(i)（顶点坐标，返回 {val,ret}）+ getBulgeAt(i)（顶点鼓度） — 踩坑记录

> 知识点 `polyline-vertex-access` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
