---
id: polyline-vertex-edit-pitfall
title: 多段线顶点编辑：setPointAt 移动 + setBulgeAt 凸度 + addVertexAt 插入 + removeVertexAt 删除 — 踩坑记录
domain: pitfalls
related: [polyline-vertex-edit]
---

# 多段线顶点编辑：setPointAt 移动 + setBulgeAt 凸度 + addVertexAt 插入 + removeVertexAt 删除 — 踩坑记录

> 知识点 `polyline-vertex-edit` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
