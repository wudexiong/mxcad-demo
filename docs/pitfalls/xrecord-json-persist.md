---
id: xrecord-json-persist-pitfall
title: 命名对象字典持久化：getNamedObjectsDictionary + McDbDictionary.addObject/getAt + Xrecord.setData — 踩坑记录
domain: pitfalls
related: [xrecord-json-persist]
---

# 命名对象字典持久化：getNamedObjectsDictionary + McDbDictionary.addObject/getAt + Xrecord.setData — 踩坑记录

> 知识点 `xrecord-json-persist` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
