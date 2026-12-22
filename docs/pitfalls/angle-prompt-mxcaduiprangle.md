---
id: angle-prompt-mxcaduiprangle-pitfall
title: 角度输入：MxCADUiPrAngle + go() 返回角度（度）+ value() 读值，用前 * Math.PI/180 转弧度 — 踩坑记录
domain: pitfalls
related: [angle-prompt-mxcaduiprangle]
---

# 角度输入：MxCADUiPrAngle + go() 返回角度（度）+ value() 读值，用前 * Math.PI/180 转弧度 — 踩坑记录

> 知识点 `angle-prompt-mxcaduiprangle` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
