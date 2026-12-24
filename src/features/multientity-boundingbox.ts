// src/features/multientity-boundingbox.ts — 功能模块：多实体包围盒：MxCADUtility.getMcDbEntitysBoundingBox(ids) → {minPt, maxPt} 缩放到对象
// 知识点 id: multientity-boundingbox（agent 训练语料）｜ 生成: 2026-12-24T08:23:50.941Z｜ generatedBy: template
import { MxCpp, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMultientityBoundingbox() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 选对象（坑：userSelect 返回 McObjectId[]）
  const ids = await MxCADUtility.userSelect("选择对象");
  if (ids.length <= 0) return;

  // ② 多实体合并包围盒（坑：返回 {minPt, maxPt} | undefined）
  const box = MxCADUtility.getMcDbEntitysBoundingBox(ids);
  if (!box) return;                 // 空/无效选择
  const { minPt, maxPt } = box;

  // ③ 缩放到包围盒（坑：zoomW 两角点）
  mxcad.zoomW(minPt, maxPt);        // ZOOM 对象

  // ④ 取边（阵列基准：ext.minPt.x / ext.maxPt.x）
  const ext = MxCADUtility.getMcDbEntitysBoundingBox(ids);
  if (ext) {
    const baseX = ext.minPt.x;      // 阵列 x 基准
    console.log("包围盒 min:", ext.minPt.x, ext.minPt.y, "| max:", ext.maxPt.x, ext.maxPt.y);
  }
}

export function setupMultientityBoundingbox(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "多实体包围盒：MxCADUt";
  btn.onclick = () => {
    runMultientityBoundingbox().catch((e) => console.error("[multientity-boundingbox]", e));
  };
  toolbar.appendChild(btn);
}