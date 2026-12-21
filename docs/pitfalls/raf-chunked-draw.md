---
id: raf-chunked-draw-pitfall
title: rAF 分片批量绘制（万级实体不卡主线程） — 踩坑记录
domain: pitfalls
related: [raf-chunked-draw]
---

# rAF 分片批量绘制（万级实体不卡主线程） — 踩坑记录

> 知识点 `raf-chunked-draw` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 取舍与陷阱
- **验证**：✅ 已对照真实 d.ts + 实测。
