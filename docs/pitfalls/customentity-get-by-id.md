---
id: customentity-get-by-id-pitfall
title: 取自定义实体：McObjectId.getMcDbCustomEntity() 返回 McDbCustomEntity + MxCADUiPrEntity.setFilter 过滤 — 踩坑记录
domain: pitfalls
related: [customentity-get-by-id]
---

# 取自定义实体：McObjectId.getMcDbCustomEntity() 返回 McDbCustomEntity + MxCADUiPrEntity.setFilter 过滤 — 踩坑记录

> 知识点 `customentity-get-by-id` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
