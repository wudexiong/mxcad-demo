---
id: block-record-create-define-pitfall
title: 创建块定义：getBlockTable().add(new McDbBlockTableRecord{name}) 建块记录 + origin 设基点 + 清空旧内容 + 克隆实体 — 踩坑记录
domain: pitfalls
related: [block-record-create-define]
---

# 创建块定义：getBlockTable().add(new McDbBlockTableRecord{name}) 建块记录 + origin 设基点 + 清空旧内容 + 克隆实体 — 踩坑记录

> 知识点 `block-record-create-define` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
