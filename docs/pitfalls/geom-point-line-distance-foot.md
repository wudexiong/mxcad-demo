---
id: geom-point-line-distance-foot-pitfall
title: 点到线段距离与垂足：crossProduct 求高 + dotProduct 投影 + 分段判断 — 踩坑记录
domain: pitfalls
related: [geom-point-line-distance-foot]
---

# 点到线段距离与垂足：crossProduct 求高 + dotProduct 投影 + 分段判断 — 踩坑记录

> 知识点 `geom-point-line-distance-foot` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
