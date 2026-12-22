---
id: curve-tangent-direction-pitfall
title: 曲线切线方向：getFirstDeriv(pt) 取切向量（直线/圆弧端点切线，测沿曲线） — 踩坑记录
domain: pitfalls
related: [curve-tangent-direction]
---

# 曲线切线方向：getFirstDeriv(pt) 取切向量（直线/圆弧端点切线，测沿曲线） — 踩坑记录

> 知识点 `curve-tangent-direction` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
