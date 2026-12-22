---
id: explode-entity-decompose-pitfall
title: 炸开实体：McDbEntity.explode() → MxCADResbuf（GetCount + AtObject 遍历子实体）+ erase 原实体 — 踩坑记录
domain: pitfalls
related: [explode-entity-decompose]
---

# 炸开实体：McDbEntity.explode() → MxCADResbuf（GetCount + AtObject 遍历子实体）+ erase 原实体 — 踩坑记录

> 知识点 `explode-entity-decompose` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
