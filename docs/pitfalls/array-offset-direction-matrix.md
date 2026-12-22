---
id: array-offset-direction-matrix-pitfall
title: 矩形阵列：锚点由偏移符号决定（正→min，负→max），旋转绕锚点不是原点 — 踩坑记录
domain: pitfalls
related: [array-offset-direction-matrix]
---

# 矩形阵列：锚点由偏移符号决定（正→min，负→max），旋转绕锚点不是原点 — 踩坑记录

> 知识点 `array-offset-direction-matrix` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
