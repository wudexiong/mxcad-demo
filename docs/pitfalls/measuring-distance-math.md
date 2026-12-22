---
id: measuring-distance-math-pitfall
title: 距离测量：distanceTo 两点距 + atan2/asin 角度换算 + addVertexAt(bulge) 多段线总长 — 踩坑记录
domain: pitfalls
related: [measuring-distance-math]
---

# 距离测量：distanceTo 两点距 + atan2/asin 角度换算 + addVertexAt(bulge) 多段线总长 — 踩坑记录

> 知识点 `measuring-distance-math` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
