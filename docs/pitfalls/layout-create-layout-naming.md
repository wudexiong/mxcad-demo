---
id: layout-create-layout-naming-pitfall
title: 创建布局：mxcad.createLayout(name) 返回 McObjectId + LayoutN 最小未用编号 + getAllLayoutName 刷新 — 踩坑记录
domain: pitfalls
related: [layout-create-layout-naming]
---

# 创建布局：mxcad.createLayout(name) 返回 McObjectId + LayoutN 最小未用编号 + getAllLayoutName 刷新 — 踩坑记录

> 知识点 `layout-create-layout-naming` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
