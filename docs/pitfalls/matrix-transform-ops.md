---
id: matrix-transform-ops-pitfall
title: 矩阵运算：McGeMatrix3d setToTranslation/setToRotation/setToScaling + postMultBy + invert — 踩坑记录
domain: pitfalls
related: [matrix-transform-ops]
---

# 矩阵运算：McGeMatrix3d setToTranslation/setToRotation/setToScaling + postMultBy + invert — 踩坑记录

> 知识点 `matrix-transform-ops` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
