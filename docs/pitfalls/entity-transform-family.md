---
id: entity-transform-family-pitfall
title: 实体变换族：move 平移 + rotate 旋转(弧度) + mirror 镜像 + scaleEntity 缩放 + transformBy 仿射矩阵 — 踩坑记录
domain: pitfalls
related: [entity-transform-family]
---

# 实体变换族：move 平移 + rotate 旋转(弧度) + mirror 镜像 + scaleEntity 缩放 + transformBy 仿射矩阵 — 踩坑记录

> 知识点 `entity-transform-family` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
