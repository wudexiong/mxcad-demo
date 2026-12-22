// src/features/current-select-highlight.ts — 功能模块：当前选择集高亮：addCurrentSelect(ids, isDisplayGrid) 加选 + clearMxCurrentSelect 清空
// 知识点 id: current-select-highlight（agent 训练语料）｜ 生成: 2026-12-22T08:22:20.206Z｜ generatedBy: template
import { MxCpp, MxCADSelectionSet, McObjectId } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurrentSelectHighlight() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 选择实体（allSelect 收集 id 数组）
  const ss = new MxCADSelectionSet();
  ss.allSelect();
  const ids: McObjectId[] = [];
  ss.forEach((id) => ids.push(id));

  // ② 加入当前选择（isDisplayGrid=夹点/高亮开关；对象多时关夹点防卡顿）
  mxcad.addCurrentSelect(ids, ids.length < 30);
  MxFun.acutPrintf(`已高亮 ${ids.length} 个对象`);

  // ③ 之后清空当前选择（deselect 命令）
  // mxcad.clearMxCurrentSelect(); // mxcad 层
  // mxcad.mxdraw.clearMxCurrentSelect(); // mxdraw 层（两层都清）
}

export function setupCurrentSelectHighlight(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "当前选择集高亮：addCur";
  btn.onclick = () => {
    runCurrentSelectHighlight().catch((e) => console.error("[current-select-highlight]", e));
  };
  toolbar.appendChild(btn);
}