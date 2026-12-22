---
id: zoom-entity-boundingbox-pitfall
title: 选中实体包围盒：userSelect 多选 + getMcDbEntitysBoundingBox 算 min/max + zoomW 缩放至边界 — 踩坑记录
domain: pitfalls
related: [zoom-entity-boundingbox]
---

# 选中实体包围盒：userSelect 多选 + getMcDbEntitysBoundingBox 算 min/max + zoomW 缩放至边界 — 踩坑记录

> 知识点 `zoom-entity-boundingbox` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
