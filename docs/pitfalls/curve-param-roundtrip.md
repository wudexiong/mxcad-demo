---
id: curve-param-roundtrip-pitfall
title: 曲线参数化：getParamAtPoint(pt) → getDistAtParam(param)（点→参数→弧长）+ getPointAtParam — 踩坑记录
domain: pitfalls
related: [curve-param-roundtrip]
---

# 曲线参数化：getParamAtPoint(pt) → getDistAtParam(param)（点→参数→弧长）+ getPointAtParam — 踩坑记录

> 知识点 `curve-param-roundtrip` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
