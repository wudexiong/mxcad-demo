---
id: custom-worlddraw-highlight-pitfall
title: 自定义实体 worldDraw：MxDbLine 子类覆写 worldDraw + drawCustomEntity 像素宽预览 — 踩坑记录
domain: pitfalls
related: [custom-worlddraw-highlight]
---

# 自定义实体 worldDraw：MxDbLine 子类覆写 worldDraw + drawCustomEntity 像素宽预览 — 踩坑记录

> 知识点 `custom-worlddraw-highlight` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
