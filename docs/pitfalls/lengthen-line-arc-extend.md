---
id: lengthen-line-arc-extend-pitfall
title: LENGTHEN 加长：直线端点沿方向延长（start.sub(end).normalize().mult(dist)）+ 圆弧改起点/终点角（getPointAtDist + isClockwise） — 踩坑记录
domain: pitfalls
related: [lengthen-line-arc-extend]
---

# LENGTHEN 加长：直线端点沿方向延长（start.sub(end).normalize().mult(dist)）+ 圆弧改起点/终点角（getPointAtDist + isClockwise） — 踩坑记录

> 知识点 `lengthen-line-arc-extend` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
