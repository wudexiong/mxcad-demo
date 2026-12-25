---
id: intersect-mode-enum-pitfall
title: 求交模式：IntersectWith(entity, McDb.Intersect) 返回 McGePoint3dArray（不延伸 vs 延伸） — 踩坑记录
domain: pitfalls
related: [intersect-mode-enum]
---

# 求交模式：IntersectWith(entity, McDb.Intersect) 返回 McGePoint3dArray（不延伸 vs 延伸） — 踩坑记录

> 知识点 `intersect-mode-enum` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
