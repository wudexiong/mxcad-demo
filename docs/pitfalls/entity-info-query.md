---
id: entity-info-query-pitfall
title: 实体信息查询：userSelect 选对象 → getMcDbEntity → instanceof 类型分发 → 读 layer/句柄/长度/面积 — 踩坑记录
domain: pitfalls
related: [entity-info-query]
---

# 实体信息查询：userSelect 选对象 → getMcDbEntity → instanceof 类型分发 → 读 layer/句柄/长度/面积 — 踩坑记录

> 知识点 `entity-info-query` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
