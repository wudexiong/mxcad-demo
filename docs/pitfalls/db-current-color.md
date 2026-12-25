---
id: db-current-color-pitfall
title: 当前颜色：setCurrentlyColorIndex/setCurrentlyTrueColor + getCurrentlyColorIndex 读写 — 踩坑记录
domain: pitfalls
related: [db-current-color]
---

# 当前颜色：setCurrentlyColorIndex/setCurrentlyTrueColor + getCurrentlyColorIndex 读写 — 踩坑记录

> 知识点 `db-current-color` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
