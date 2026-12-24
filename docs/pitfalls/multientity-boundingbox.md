---
id: multientity-boundingbox-pitfall
title: 多实体包围盒：MxCADUtility.getMcDbEntitysBoundingBox(ids) → {minPt, maxPt} 缩放到对象 — 踩坑记录
domain: pitfalls
related: [multientity-boundingbox]
---

# 多实体包围盒：MxCADUtility.getMcDbEntitysBoundingBox(ids) → {minPt, maxPt} 缩放到对象 — 踩坑记录

> 知识点 `multientity-boundingbox` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
