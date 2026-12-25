---
id: customentity-mcdbcustom-dwgfiler-pitfall
title: 自定义实体：McDbCustomEntity 继承 + rxInit 注册 + dwgIn/OutFields 序列化 + worldDraw — 踩坑记录
domain: pitfalls
related: [customentity-mcdbcustom-dwgfiler]
---

# 自定义实体：McDbCustomEntity 继承 + rxInit 注册 + dwgIn/OutFields 序列化 + worldDraw — 踩坑记录

> 知识点 `customentity-mcdbcustom-dwgfiler` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
