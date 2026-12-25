---
id: entity-draw-order-top-pitfall
title: 显示顺序置顶：getMinMaxDrawOrder() 取 {minDrawOrder, maxDrawOrder} + drawOrder = maxDrawOrder + 1 — 踩坑记录
domain: pitfalls
related: [entity-draw-order-top]
---

# 显示顺序置顶：getMinMaxDrawOrder() 取 {minDrawOrder, maxDrawOrder} + drawOrder = maxDrawOrder + 1 — 踩坑记录

> 知识点 `entity-draw-order-top` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
