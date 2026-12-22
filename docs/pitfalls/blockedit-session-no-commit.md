---
id: blockedit-session-no-commit-pitfall
title: 块编辑会话：无中间提交 API → 保存=endBlockEdit+重进 startBlockEdit（防闪动）；取消=undo 回滚到 undoMark — 踩坑记录
domain: pitfalls
related: [blockedit-session-no-commit]
---

# 块编辑会话：无中间提交 API → 保存=endBlockEdit+重进 startBlockEdit（防闪动）；取消=undo 回滚到 undoMark — 踩坑记录

> 知识点 `blockedit-session-no-commit` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
