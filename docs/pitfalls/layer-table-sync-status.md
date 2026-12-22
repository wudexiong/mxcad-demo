---
id: layer-table-sync-status-pitfall
title: 图层表同步与刷新：updateLayerDisplayStatus 必须先于 updateDisplay — 踩坑记录
domain: pitfalls
related: [layer-table-sync-status]
---

# 图层表同步与刷新：updateLayerDisplayStatus 必须先于 updateDisplay — 踩坑记录

> 知识点 `layer-table-sync-status` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
