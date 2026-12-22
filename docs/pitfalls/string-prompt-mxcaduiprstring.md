---
id: string-prompt-mxcaduiprstring-pitfall
title: 字符串输入：MxCADUiPrString + go() 返回 string|null（标注文字覆盖/样式名）+ setKeyWords 清关键字 + value() 读值 — 踩坑记录
domain: pitfalls
related: [string-prompt-mxcaduiprstring]
---

# 字符串输入：MxCADUiPrString + go() 返回 string|null（标注文字覆盖/样式名）+ setKeyWords 清关键字 + value() 读值 — 踩坑记录

> 知识点 `string-prompt-mxcaduiprstring` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
