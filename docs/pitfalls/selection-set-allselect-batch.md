---
id: selection-set-allselect-batch-pitfall
title: 选择集：MxCADSelectionSet.allSelect() 全选 + forEach 批量遍历（getMcDbEntity + count/getIds），可传 Resbuf 过滤 — 踩坑记录
domain: pitfalls
related: [selection-set-allselect-batch]
---

# 选择集：MxCADSelectionSet.allSelect() 全选 + forEach 批量遍历（getMcDbEntity + count/getIds），可传 Resbuf 过滤 — 踩坑记录

> 知识点 `selection-set-allselect-batch` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
