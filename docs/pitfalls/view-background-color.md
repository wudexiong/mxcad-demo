---
id: view-background-color-pitfall
title: 视图背景色：getViewColor 读 + setViewBackgroundColor(r,g,b) 设 + callEvent 广播 — 踩坑记录
domain: pitfalls
related: [view-background-color]
---

# 视图背景色：getViewColor 读 + setViewBackgroundColor(r,g,b) 设 + callEvent 广播 — 踩坑记录

> 知识点 `view-background-color` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
