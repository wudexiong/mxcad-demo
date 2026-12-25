---
id: database-wblock-clipboard-pitfall
title: 数据库写块：McDbDatabase.wblock(目标库, 实体id) + insert(库) + saveAs/readFile 跨库复制 — 踩坑记录
domain: pitfalls
related: [database-wblock-clipboard]
---

# 数据库写块：McDbDatabase.wblock(目标库, 实体id) + insert(库) + saveAs/readFile 跨库复制 — 踩坑记录

> 知识点 `database-wblock-clipboard` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
