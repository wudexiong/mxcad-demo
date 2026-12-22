---
id: text-entity-boundingbox-pitfall
title: 文字实体包围盒：getTextEntityBox(mText, false) 测量文字宽高（先设 textString） — 踩坑记录
domain: pitfalls
related: [text-entity-boundingbox]
---

# 文字实体包围盒：getTextEntityBox(mText, false) 测量文字宽高（先设 textString） — 踩坑记录

> 知识点 `text-entity-boundingbox` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
