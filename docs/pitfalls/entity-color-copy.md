---
id: entity-color-copy-pitfall
title: 实体颜色：trueColor/colorIndex + getColorValue + copyEntProps（随层/随块） — 踩坑记录
domain: pitfalls
related: [entity-color-copy]
---

# 实体颜色：trueColor/colorIndex + getColorValue + copyEntProps（随层/随块） — 踩坑记录

> 知识点 `entity-color-copy` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
