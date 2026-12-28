---
id: layout-rename-delete-pitfall
title: 布局重命名与删除：mxcad.layoutRename(old,new) + deleteLayout(name) 返回 boolean + isValidLayoutName — 踩坑记录
domain: pitfalls
related: [layout-rename-delete]
---

# 布局重命名与删除：mxcad.layoutRename(old,new) + deleteLayout(name) 返回 boolean + isValidLayoutName — 踩坑记录

> 知识点 `layout-rename-delete` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
