// src/features/zoom-entity-boundingbox.ts — 功能模块：选中实体包围盒：userSelect 多选 + getMcDbEntitysBoundingBox 算 min/max + zoomW 缩放至边界
// 知识点 id: zoom-entity-boundingbox（agent 训练语料）｜ 生成: 2026-12-22T07:45:53.962Z｜ generatedBy: template
import { McObjectId, MxCpp, MxCADUtility, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runZoomEntityBoundingbox() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 多选对象（userSelect 返回 McObjectId[]，长度 0 = 放弃）
  const ids: McObjectId[] = await MxCADUtility.userSelect("选择要缩放的对象");

  // ② 计算选中实体包围盒（返回 {minPt, maxPt} | undefined；undefined = 无有效实体）
  const box = MxCADUtility.getMcDbEntitysBoundingBox(ids);
  if (!box) { MxFun.acutPrintf("没有有效实体"); return; }
  const { minPt, maxPt } = box; // McGePoint3d

  // ③ 缩放至包围盒（zoomW 接受 min/max 两点）
  mxcad.zoomW(minPt, maxPt);
  MxFun.acutPrintf(`已缩放至包围盒 (${minPt.x.toFixed(1)}, ${minPt.y.toFixed(1)}) ~ (${maxPt.x.toFixed(1)}, ${maxPt.y.toFixed(1)})`);
}

export function setupZoomEntityBoundingbox(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "选中实体包围盒：userSe";
  btn.onclick = () => {
    runZoomEntityBoundingbox().catch((e) => console.error("[zoom-entity-boundingbox]", e));
  };
  toolbar.appendChild(btn);
}