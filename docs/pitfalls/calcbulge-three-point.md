---
id: calcbulge-three-point-pitfall
title: 鼓度计算：MxCADUtility.calcBulge(起点,中点,终点) 过三点圆弧鼓度 {val,ret} + val>0 逆时针（改弧段后 setBulgeAt 重算） — 踩坑记录
domain: pitfalls
related: [calcbulge-three-point]
---

# 鼓度计算：MxCADUtility.calcBulge(起点,中点,终点) 过三点圆弧鼓度 {val,ret} + val>0 逆时针（改弧段后 setBulgeAt 重算） — 踩坑记录

> 知识点 `calcbulge-three-point` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
