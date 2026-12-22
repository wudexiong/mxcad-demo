---
id: current-select-get-pitfall
title: 读取当前选择集：MxCADUtility.getCurrentSelect() → McObjectId[]（isFilterOffLayers 过滤 + isValid 校验） — 踩坑记录
domain: pitfalls
related: [current-select-get]
---

# 读取当前选择集：MxCADUtility.getCurrentSelect() → McObjectId[]（isFilterOffLayers 过滤 + isValid 校验） — 踩坑记录

> 知识点 `current-select-get` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
