---
id: savefile-database-serialize-pitfall
title: 文件保存：mxcad.saveFile 序列化绘制数据库 → 文件数据回调（data.buffer），isDownland=false 不触发下载 — 踩坑记录
domain: pitfalls
related: [savefile-database-serialize]
---

# 文件保存：mxcad.saveFile 序列化绘制数据库 → 文件数据回调（data.buffer），isDownland=false 不触发下载 — 踩坑记录

> 知识点 `savefile-database-serialize` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
