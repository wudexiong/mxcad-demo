---
id: db-current-linetype-lineweight-pitfall
title: 当前线型/线宽：setCurrentlyLineTypeName/setCurrentlyLineWeight + setCurrentlyLineTypeScale 读写 — 踩坑记录
domain: pitfalls
related: [db-current-linetype-lineweight]
---

# 当前线型/线宽：setCurrentlyLineTypeName/setCurrentlyLineWeight + setCurrentlyLineTypeScale 读写 — 踩坑记录

> 知识点 `db-current-linetype-lineweight` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
