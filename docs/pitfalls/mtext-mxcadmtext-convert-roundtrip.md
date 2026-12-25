---
id: mtext-mxcadmtext-convert-roundtrip-pitfall
title: MxCADMText 双向转换：fromMText(McDbMText→) / toMText(→回写，可拆分多实体) — 踩坑记录
domain: pitfalls
related: [mtext-mxcadmtext-convert-roundtrip]
---

# MxCADMText 双向转换：fromMText(McDbMText→) / toMText(→回写，可拆分多实体) — 踩坑记录

> 知识点 `mtext-mxcadmtext-convert-roundtrip` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
