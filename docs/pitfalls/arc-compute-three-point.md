---
id: arc-compute-three-point-pitfall
title: 三点建弧：McDbArc.computeArc(x1,y1,x2,y2,x3,y3) + getGripPoints() 取弧中点（自动凸度） — 踩坑记录
domain: pitfalls
related: [arc-compute-three-point]
---

# 三点建弧：McDbArc.computeArc(x1,y1,x2,y2,x3,y3) + getGripPoints() 取弧中点（自动凸度） — 踩坑记录

> 知识点 `arc-compute-three-point` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
