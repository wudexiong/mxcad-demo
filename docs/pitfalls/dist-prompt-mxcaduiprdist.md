---
id: dist-prompt-mxcaduiprdist-pitfall
title: 距离输入：MxCADUiPrDist + setBasePt/setUseBasePt（基点动态跟随）+ go() 返回距离 + value() 读值 — 踩坑记录
domain: pitfalls
related: [dist-prompt-mxcaduiprdist]
---

# 距离输入：MxCADUiPrDist + setBasePt/setUseBasePt（基点动态跟随）+ go() 返回距离 + value() 读值 — 踩坑记录

> 知识点 `dist-prompt-mxcaduiprdist` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
