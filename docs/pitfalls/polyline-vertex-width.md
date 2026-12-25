---
id: polyline-vertex-width-pitfall
title: 多段线顶点线宽：getWidthsAt(i) → {val1, val2}（起点/端点宽度）+ setWidthsAt(i, w1, w2) — 踩坑记录
domain: pitfalls
related: [polyline-vertex-width]
---

# 多段线顶点线宽：getWidthsAt(i) → {val1, val2}（起点/端点宽度）+ setWidthsAt(i, w1, w2) — 踩坑记录

> 知识点 `polyline-vertex-width` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
