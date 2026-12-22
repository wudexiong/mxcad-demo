---
id: drafting-settings-sysvar-units-pitfall
title: 系统变量读写：getSysVarLong/Double/Point + setSysVarLong/Double/Point2d + 屏幕相对值换算（viewCoordLong2Cad） — 踩坑记录
domain: pitfalls
related: [drafting-settings-sysvar-units]
---

# 系统变量读写：getSysVarLong/Double/Point + setSysVarLong/Double/Point2d + 屏幕相对值换算（viewCoordLong2Cad） — 踩坑记录

> 知识点 `drafting-settings-sysvar-units` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
