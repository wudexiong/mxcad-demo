---
id: view3d-pointpick-transform-pitfall
title: 3D 视图拾取点：MxCADUiPrPointTransform(getMxCADViewSpinMatrix()) + clearLastInputPoint + setUserDraw 预览 — 踩坑记录
domain: pitfalls
related: [view3d-pointpick-transform]
---

# 3D 视图拾取点：MxCADUiPrPointTransform(getMxCADViewSpinMatrix()) + clearLastInputPoint + setUserDraw 预览 — 踩坑记录

> 知识点 `view3d-pointpick-transform` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
