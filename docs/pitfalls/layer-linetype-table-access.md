---
id: layer-linetype-table-access-pitfall
title: 图层/线型表访问：getLayerTable().get/add + getLinetypeTable().get → linetypeObjectId — 踩坑记录
domain: pitfalls
related: [layer-linetype-table-access]
---

# 图层/线型表访问：getLayerTable().get/add + getLinetypeTable().get → linetypeObjectId — 踩坑记录

> 知识点 `layer-linetype-table-access` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
