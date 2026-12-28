// src/features/view-size-cad-unit.ts — 功能模块：视图尺寸转 CAD：getViewWidth()/getViewHeight() 像素 + viewCoordLong2Cad 换算 + 引导线到视图边缘
// 知识点 id: view-size-cad-unit（agent 训练语料）｜ 生成: 2026-12-28T03:42:23.567Z｜ generatedBy: template
import { MxCpp, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runViewSizeCadUnit() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 视图宽高（像素）（坑：getViewWidth()/getViewHeight() 返回视区像素尺寸 number）
  //    真实：_MEASUREGEOM.ts:382-383 MxFun.viewCoordLong2Cad(mxcad.mxdraw.getViewWidth())
  const viewW = mxcad.mxdraw.getViewWidth();
  const viewH = mxcad.mxdraw.getViewHeight();
  console.log("视图像素:", viewW, "x", viewH);

  // ② 像素 → CAD 单位（坑：viewCoordLong2Cad(px) 换算视区长度到 CAD；MxFun 从 mxdraw 导入）
  //    真实：_MEASUREGEOM.ts:382-383 const x = MxFun.viewCoordLong2Cad(mxcad.mxdraw.getViewWidth())
  const cadW = MxFun.viewCoordLong2Cad(viewW);
  const cadH = MxFun.viewCoordLong2Cad(viewH);
  console.log("视图 CAD 单位:", cadW, "x", cadH);

  // ③ 引导线到视图边缘（坑：pt1..pt4 在 CAD 坐标（±cadW/±cadH）；测量/临时参考）
  //    真实：_MEASUREGEOM.ts:384-388 pt1 = new McGePoint3d(-x, pt.y); pt2 = new McGePoint3d(pt.x + x, pt.y); ...
  const pt = new McGePoint3d(0, 0, 0);
  const pt1 = new McGePoint3d(-cadW, pt.y);
  const pt2 = new McGePoint3d(pt.x + cadW, pt.y);
  const pt3 = new McGePoint3d(pt.x, pt.y + cadH);
  const pt4 = new McGePoint3d(pt.x, -cadH);
  console.log("引导线端点:", pt1, pt2, pt3, pt4);
}

export function setupViewSizeCadUnit(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "视图尺寸转 CAD：getV";
  btn.onclick = () => {
    runViewSizeCadUnit().catch((e) => console.error("[view-size-cad-unit]", e));
  };
  toolbar.appendChild(btn);
}