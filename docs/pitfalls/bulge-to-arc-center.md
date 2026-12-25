---
id: bulge-to-arc-center-pitfall
title: 凸度→圆心：start/end/bulge 反算弧圆心（distanceTo + perpVector + normalize + mult） — 踩坑记录
domain: pitfalls
related: [bulge-to-arc-center]
---

# 凸度→圆心：start/end/bulge 反算弧圆心（distanceTo + perpVector + normalize + mult） — 踩坑记录

> 知识点 `bulge-to-arc-center` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
