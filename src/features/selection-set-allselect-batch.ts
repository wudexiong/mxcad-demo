// src/features/selection-set-allselect-batch.ts — 功能模块：选择集：MxCADSelectionSet.allSelect() 全选 + forEach 批量遍历（getMcDbEntity + count/getIds），可传 Resbuf 过滤
// 知识点 id: selection-set-allselect-batch（agent 训练语料）｜ 生成: 2026-12-22T07:00:59.656Z｜ generatedBy: template
import { MxCpp, MxCADSelectionSet, McDbCircle, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runSelectionSetAllselectBatch() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画几个实体（作为批量处理对象）
  mxcad.drawEntity(new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0)));
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(50, 30, 0);
  circle.radius = 20;
  mxcad.drawEntity(circle);
  mxcad.updateDisplay();

  // ② 全选（坑：allSelect 可传 MxCADResbuf 过滤；返回选中个数）
  const ss = new MxCADSelectionSet();
  const count = ss.allSelect();
  MxFun.acutPrintf(`全选了 ${count} 个实体`);

  // ③ 批量遍历（坑：forEach 回调参数是 McObjectId，需 getMcDbEntity()）
  ss.forEach((objId) => {
    const ent = objId.getMcDbEntity();
    if (!ent) return;
    ent.colorIndex = 1; // 批量改色（红色）
    ent.layer = "0"; // 批量改层
  });

  // ④ 读结果（坑：getIds 返回 McObjectId[]）
  MxFun.acutPrintf(`选中 ${ss.count()} 个，ids = ${ss.getIds().length}`);
  mxcad.updateDisplay();
}

export function setupSelectionSetAllselectBatch(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "选择集：MxCADSelec";
  btn.onclick = () => {
    runSelectionSetAllselectBatch().catch((e) => console.error("[selection-set-allselect-batch]", e));
  };
  toolbar.appendChild(btn);
}