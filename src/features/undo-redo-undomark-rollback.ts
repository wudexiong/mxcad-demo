// src/features/undo-redo-undomark-rollback.ts — 功能模块：撤销/重做：undo()/redo()/undoMark()/isUndo()/isRedo() + setAttribute({EnableUndo}) 清栈坑
// 知识点 id: undo-redo-undomark-rollback（agent 训练语料）｜ 生成: 2026-12-25T06:56:57.725Z｜ generatedBy: template
import { MxCpp, McDbLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runUndoRedoUndomarkRollback() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 打撤销标记（坑：undoMark() 在当前设回退点；预览/临时写入前调用）
  mxcad.undoMark();
  console.log("撤销标记已设");

  // ② 做临时写入（画临时实体；预览/编辑用）
  const l1 = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0));
  const l2 = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(0, 100, 0));
  mxcad.drawEntity(l1);
  mxcad.drawEntity(l2);
  mxcad.updateDisplay();

  // ③ 是否有可撤销/重做（坑：isUndo()/isRedo() 查询）
  console.log("可撤销:", mxcad.isUndo(), "可重做:", mxcad.isRedo()); // true / false

  // ④ 撤销回标记（坑：undo() 回退到 undoMark 处，干净滚掉临时实体；不动用户撤销栈）
  mxcad.undo();
  mxcad.updateDisplay();
  console.log("已回滚临时实体:", !mxcad.isUndo() || mxcad.isRedo());

  // ⑤ 重做（坑：redo() 反回退重做）
  mxcad.redo();
  mxcad.updateDisplay();
  console.log("重做后可撤销:", mxcad.isUndo()); // true

  // ⑥ 坑：绝不用 setAttribute({EnableUndo:false})——实测一执行就清空整个撤销栈
  //    正确：全程不改 EnableUndo；undo() 精确回滚本次写入，用户既有撤销栈保留
  console.log("（EnableUndo 全程不改，撤销栈保留）");
}

export function setupUndoRedoUndomarkRollback(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "撤销/重做：undo()/r";
  btn.onclick = () => {
    runUndoRedoUndomarkRollback().catch((e) => console.error("[undo-redo-undomark-rollback]", e));
  };
  toolbar.appendChild(btn);
}