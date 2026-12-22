---
id: aligned-dimension-drawdim-pitfall
title: 对齐标注：mxcad.drawDimAligned（一键落标注）+ id.getMcDbDimension() 取实体 + dimensionText/textPosition 覆盖 + 标注样式 — 踩坑记录
domain: pitfalls
related: [aligned-dimension-drawdim]
---

# 对齐标注：mxcad.drawDimAligned（一键落标注）+ id.getMcDbDimension() 取实体 + dimensionText/textPosition 覆盖 + 标注样式 — 踩坑记录

> 知识点 `aligned-dimension-drawdim` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
