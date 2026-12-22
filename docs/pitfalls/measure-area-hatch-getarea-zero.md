---
id: measure-area-hatch-getarea-zero-pitfall
title: 面积测量与填充：getArea() 对有效区域返回 0 → 手算回退（πr²/椭圆 πab/Ramanujan）+ drawPathToHatch — 踩坑记录
domain: pitfalls
related: [measure-area-hatch-getarea-zero]
---

# 面积测量与填充：getArea() 对有效区域返回 0 → 手算回退（πr²/椭圆 πab/Ramanujan）+ drawPathToHatch — 踩坑记录

> 知识点 `measure-area-hatch-getarea-zero` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
