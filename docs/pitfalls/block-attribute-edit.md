---
id: block-attribute-edit-pitfall
title: 块属性编辑：getAllAttribute 读 → McDbAttribute 改 → assertObjectModification 提交 — 踩坑记录
domain: pitfalls
related: [block-attribute-edit]
---

# 块属性编辑：getAllAttribute 读 → McDbAttribute 改 → assertObjectModification 提交 — 踩坑记录

> 知识点 `block-attribute-edit` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
