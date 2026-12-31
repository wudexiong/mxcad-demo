// src/features/screencoordlong2doc-convert-width.ts — 功能模块：屏幕长转 CAD 单位：MxFun.screenCoordLong2Doc(px) 换算 + 多段线 constantWidth 恒定线宽
// 知识点 id: screencoordlong2doc-convert-width（agent 训练语料）｜ 生成: 2026-12-31T02:13:09.247Z｜ generatedBy: template
import { MxCpp, MxCADUiPrEntity, McDbPolyline } from "mxcad";
import { MxFun } from "mxdraw"; // 坑: MxFun 从 mxdraw 导入（cycle 82 同款坑）

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runScreencoordlong2docConvertWidth() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 屏幕像素长度 → CAD 单位（真实: Plot.ts:165 pl.constantWidth = MxFun.screenCoordLong2Doc(2)）
  //    坑: 返回 number（CAD 单位），依赖当前视图缩放
  const widthDoc = MxFun.screenCoordLong2Doc(2);
  console.log("屏幕 2px →", widthDoc, "CAD 单位（多段线恒定线宽）");

  // ② 拾取多段线（坑: go() 返回 McObjectId|null——取消 null；instanceof McDbPolyline 校验）
  const getEnt = new MxCADUiPrEntity();
  getEnt.setMessage("\n拾取多段线设置恒定线宽:");
  const entId = await getEnt.go();
  if (!entId) return;
  const pl = entId.getMcDbEntity();
  if (!(pl instanceof McDbPolyline)) { console.log("非多段线"); return; }

  // ③ 设置恒定线宽（真实: Plot.ts:165 pl.constantWidth = MxFun.screenCoordLong2Doc(2)）
  //    坑: constantWidth 是 get/set 属性；值是 CAD 单位（屏幕长换算），非像素
  pl.constantWidth = widthDoc;
  mxcad.updateDisplay();
  console.log("已设恒定线宽:", pl.constantWidth);
}

export function setupScreencoordlong2docConvertWidth(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "屏幕长转 CAD 单位：Mx";
  btn.onclick = () => {
    runScreencoordlong2docConvertWidth().catch((e) => console.error("[screencoordlong2doc-convert-width]", e));
  };
  toolbar.appendChild(btn);
}