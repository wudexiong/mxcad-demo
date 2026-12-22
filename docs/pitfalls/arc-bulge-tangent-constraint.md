---
id: arc-bulge-tangent-constraint-pitfall
title: 圆弧鼓度求解：切线约束 + 中垂线 ∩ 切法线 = 圆心 + angleTo1 选弧侧 + calcBulge — 踩坑记录
domain: pitfalls
related: [arc-bulge-tangent-constraint]
---

# 圆弧鼓度求解：切线约束 + 中垂线 ∩ 切法线 = 圆心 + angleTo1 选弧侧 + calcBulge — 踩坑记录

> 知识点 `arc-bulge-tangent-constraint` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
