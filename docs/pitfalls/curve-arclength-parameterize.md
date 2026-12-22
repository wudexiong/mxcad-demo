---
id: curve-arclength-parameterize-pitfall
title: 曲线弧长参数：getLength + getDistAtPoint(弧长) + getPointAtDist(弧长处点) 沿曲线取点 — 踩坑记录
domain: pitfalls
related: [curve-arclength-parameterize]
---

# 曲线弧长参数：getLength + getDistAtPoint(弧长) + getPointAtDist(弧长处点) 沿曲线取点 — 踩坑记录

> 知识点 `curve-arclength-parameterize` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
