---
id: selection-set-type-filter-pitfall
title: 选择集类型过滤：crossingSelect(角点, MxCADResbuf([DxfCode.kEntityType, 类型串])) + count() — 踩坑记录
domain: pitfalls
related: [selection-set-type-filter]
---

# 选择集类型过滤：crossingSelect(角点, MxCADResbuf([DxfCode.kEntityType, 类型串])) + count() — 踩坑记录

> 知识点 `selection-set-type-filter` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
