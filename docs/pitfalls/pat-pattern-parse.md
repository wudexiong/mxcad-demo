---
id: pat-pattern-parse-pitfall
title: .pat 图案文件解析：*ID,名称 起点 + 线定义行 → ((线1) (线2)…) 供 addPatternDefinition（GBK 编码坑） — 踩坑记录
domain: pitfalls
related: [pat-pattern-parse]
---

# .pat 图案文件解析：*ID,名称 起点 + 线定义行 → ((线1) (线2)…) 供 addPatternDefinition（GBK 编码坑） — 踩坑记录

> 知识点 `pat-pattern-parse` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
