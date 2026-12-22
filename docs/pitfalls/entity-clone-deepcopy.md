---
id: entity-clone-deepcopy-pitfall
title: 实体克隆：ent.clone() 深拷贝（as McDbXxx 转型）+ 跨块记录复制 appendAcDbEntity — 踩坑记录
domain: pitfalls
related: [entity-clone-deepcopy]
---

# 实体克隆：ent.clone() 深拷贝（as McDbXxx 转型）+ 跨块记录复制 appendAcDbEntity — 踩坑记录

> 知识点 `entity-clone-deepcopy` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
