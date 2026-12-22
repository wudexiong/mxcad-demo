---
id: measuring-radius-diameter-pitfall
title: 半径测量：AddMcDbEntityTypes 过滤 + instanceof 圆/弧 → radius + getClosestPointTo 最近点 — 踩坑记录
domain: pitfalls
related: [measuring-radius-diameter]
---

# 半径测量：AddMcDbEntityTypes 过滤 + instanceof 圆/弧 → radius + getClosestPointTo 最近点 — 踩坑记录

> 知识点 `measuring-radius-diameter` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
