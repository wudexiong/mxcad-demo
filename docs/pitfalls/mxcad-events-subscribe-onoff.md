---
id: mxcad-events-subscribe-onoff-pitfall
title: mxcad 事件订阅：on(\"selectChange\"/\"databaseModify\"/\"objectModified\") + off + callEvent — 踩坑记录
domain: pitfalls
related: [mxcad-events-subscribe-onoff]
---

# mxcad 事件订阅：on(\"selectChange\"/\"databaseModify\"/\"objectModified\") + off + callEvent — 踩坑记录

> 知识点 `mxcad-events-subscribe-onoff` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
