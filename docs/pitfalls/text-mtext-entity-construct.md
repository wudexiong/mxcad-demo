---
id: text-mtext-entity-construct-pitfall
title: TEXT 单行 / MTEXT 多行实体构造：McDbMText 用 location（不是 position）+ contents 格式码 + 对齐/附着点枚举 — 踩坑记录
domain: pitfalls
related: [text-mtext-entity-construct]
---

# TEXT 单行 / MTEXT 多行实体构造：McDbMText 用 location（不是 position）+ contents 格式码 + 对齐/附着点枚举 — 踩坑记录

> 知识点 `text-mtext-entity-construct` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
