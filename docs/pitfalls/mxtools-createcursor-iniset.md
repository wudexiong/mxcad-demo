---
id: mxtools-createcursor-iniset-pitfall
title: CAD 光标：MxTools.createCursor(尺寸,拾取框,颜色) 生成 Rect/Cross/Normal/Pan 光标集 + MxFun.setIniset 同步拾取框 — 踩坑记录
domain: pitfalls
related: [mxtools-createcursor-iniset]
---

# CAD 光标：MxTools.createCursor(尺寸,拾取框,颜色) 生成 Rect/Cross/Normal/Pan 光标集 + MxFun.setIniset 同步拾取框 — 踩坑记录

> 知识点 `mxtools-createcursor-iniset` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
