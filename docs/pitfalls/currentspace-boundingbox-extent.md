---
id: currentspace-boundingbox-extent-pitfall
title: 模型空间范围：currentSpace.getBoundingBox()（{minPt,maxPt} 全图外包）+ invalidBoundingBoxBuffer 刷新 — 踩坑记录
domain: pitfalls
related: [currentspace-boundingbox-extent]
---

# 模型空间范围：currentSpace.getBoundingBox()（{minPt,maxPt} 全图外包）+ invalidBoundingBoxBuffer 刷新 — 踩坑记录

> 知识点 `currentspace-boundingbox-extent` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
