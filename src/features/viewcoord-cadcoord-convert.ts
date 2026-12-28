// src/features/viewcoord-cadcoord-convert.ts — 功能模块：视区与 CAD 坐标互转：mxcad.viewCoord2Cad(pt) + cadCoord2View(pt) 返回 McGePoint3d
// 知识点 id: viewcoord-cadcoord-convert（agent 训练语料）｜ 生成: 2026-12-28T03:27:15.910Z｜ generatedBy: template
import { MxCpp, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runViewcoordCadcoordConvert() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 鼠标 client 像素 → 画布相对（坑：getCanvas().getBoundingClientRect() 取画布偏移，client 坐标减之）
  //    真实：mtext/entry.ts:372-378 getCadPointFromClient——rect=getCanvas().getBoundingClientRect()
  //          → viewCoord2Cad(new McGePoint3d(clientX-rect.left, clientY-rect.top, 0))
  const clientX = 100, clientY = 100;   // 示例鼠标 client 像素
  const rect = mxcad.mxdraw.getCanvas().getBoundingClientRect();
  const viewPt = new McGePoint3d(clientX - rect.left, clientY - rect.top, 0);

  // ② 视区像素 → CAD 坐标（坑：viewCoord2Cad(pt) 返回新 McGePoint3d；z 传 0；输入是画布相对像素）
  //    真实：mtext/entry.ts:378 return mxcad.viewCoord2Cad(new McGePoint3d(clientX-rect.left, clientY-rect.top, 0))
  const cadPt = mxcad.viewCoord2Cad(viewPt);
  console.log("视区像素 → CAD:", viewPt, "→", cadPt);

  // ③ CAD 坐标 → 视区像素（坑：cadCoord2View(pt) 返回 McGePoint3d（x/y 为视区像素）；与 ② 互逆）
  //    真实：mtext/entry.ts:413 mxcad.mxdraw.cadCoord2View(anchors.rulerX, anchors.topY, 0)
  const backView = mxcad.cadCoord2View(cadPt);
  console.log("CAD → 视区像素:", cadPt, "→", backView);

  // ④ 往返校验（坑：两者互逆——cadCoord2View(viewCoord2Cad(pt)) 往返回原，误差≈0）
  const roundTrip = mxcad.viewCoord2Cad(mxcad.cadCoord2View(cadPt));
  console.log("往返误差:", cadPt.distanceTo(roundTrip));
}

export function setupViewcoordCadcoordConvert(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "视区与 CAD 坐标互转：m";
  btn.onclick = () => {
    runViewcoordCadcoordConvert().catch((e) => console.error("[viewcoord-cadcoord-convert]", e));
  };
  toolbar.appendChild(btn);
}