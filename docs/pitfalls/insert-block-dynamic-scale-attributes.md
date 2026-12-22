---
id: insert-block-dynamic-scale-attributes-pitfall
title: INSERT 块插入：scaleFactors 非均匀动态比例（≠setScale 均匀）+ 旋转绕插入点（弧度）+ explode 分解 — 踩坑记录
domain: pitfalls
related: [insert-block-dynamic-scale-attributes]
---

# INSERT 块插入：scaleFactors 非均匀动态比例（≠setScale 均匀）+ 旋转绕插入点（弧度）+ explode 分解 — 踩坑记录

> 知识点 `insert-block-dynamic-scale-attributes` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
