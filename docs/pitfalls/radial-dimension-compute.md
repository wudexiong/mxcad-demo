---
id: radial-dimension-compute-pitfall
title: 径向标注：new McDbRadialDimension() + dim.compute(实体, 拾取点) 计算 + drawEntity 落图（非 drawDimRadial）+ center/chordPoint/leaderLength 手工参数 — 踩坑记录
domain: pitfalls
related: [radial-dimension-compute]
---

# 径向标注：new McDbRadialDimension() + dim.compute(实体, 拾取点) 计算 + drawEntity 落图（非 drawDimRadial）+ center/chordPoint/leaderLength 手工参数 — 踩坑记录

> 知识点 `radial-dimension-compute` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
