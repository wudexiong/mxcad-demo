---
id: undo-redo-undomark-rollback-pitfall
title: 撤销/重做：undo()/redo()/undoMark()/isUndo()/isRedo() + setAttribute({EnableUndo}) 清栈坑 — 踩坑记录
domain: pitfalls
related: [undo-redo-undomark-rollback]
---

# 撤销/重做：undo()/redo()/undoMark()/isUndo()/isRedo() + setAttribute({EnableUndo}) 清栈坑 — 踩坑记录

> 知识点 `undo-redo-undomark-rollback` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

# 撤销/重做：`undo()`/`redo()`/`undoMark()`/`isUndo()`/`isRedo()` + `setAttribute({EnableUndo})` 清栈坑
## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
