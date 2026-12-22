---
id: mtext-rich-text-contents-pitfall
title: 多行文字富文本：McDbMText.contents 控制码 + getTextString（\\P 换行/\\f 字体/\\H 高/\\C 色） — 踩坑记录
domain: pitfalls
related: [mtext-rich-text-contents]
---

# 多行文字富文本：McDbMText.contents 控制码 + getTextString（\\P 换行/\\f 字体/\\H 高/\\C 色） — 踩坑记录

> 知识点 `mtext-rich-text-contents` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
