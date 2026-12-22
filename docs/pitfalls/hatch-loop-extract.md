---
id: hatch-loop-extract-pitfall
title: 填充边界循环提取：numLoops + getLoopAt(i) 取 vertices/bulges + appendLoop 建填充 — 踩坑记录
domain: pitfalls
related: [hatch-loop-extract]
---

# 填充边界循环提取：numLoops + getLoopAt(i) 取 vertices/bulges + appendLoop 建填充 — 踩坑记录

> 知识点 `hatch-loop-extract` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
