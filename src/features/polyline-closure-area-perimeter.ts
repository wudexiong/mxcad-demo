// src/features/polyline-closure-area-perimeter.ts — 功能模块：闭合多段线：McDbPolyline.isClosed + getArea()/getLength()（闭合才有面积/周长）
// 知识点 id: polyline-closure-area-perimeter（agent 训练语料）｜ 生成: 2026-12-22T09:39:47.640Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPolylineClosureAreaPerimeter() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 构造多段线（坑：addVertexAt 追加，bulge 第 2 参=圆弧凸度）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(100, 0, 0));
  pl.addVertexAt(new McGePoint3d(100, 80, 0));
  pl.addVertexAt(new McGePoint3d(0, 80, 0));
  pl.constantWidth = 0;

  // ② 闭合（坑：isClosed 是属性，不是方法；闭合后才可算面积）
  pl.isClosed = true;

  // ③ 面积/周长（坑：getArea()/getLength() 返回 {val, ret}，用 .val）
  const area = pl.getArea();       // { val: number, ret: boolean }
  const len = pl.getLength();      // { val: number, ret: boolean }
  if (area.ret) console.log("面积 =", area.val.toFixed(4));
  console.log("周长 =", len.val.toFixed(4));

  // ④ 信息（Mx_List 实测输出）
  console.log(pl.isClosed ? "闭合" : "打开");  // 读闭合状态
  console.log("顶点数 =", pl.numVerts());      // 顶点数
  console.log("固定宽度 =", pl.constantWidth.toFixed(4));

  mxcad.drawEntity(pl);
  mxcad.updateDisplay();
}

export function setupPolylineClosureAreaPerimeter(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "闭合多段线：McDbPoly";
  btn.onclick = () => {
    runPolylineClosureAreaPerimeter().catch((e) => console.error("[polyline-closure-area-perimeter]", e));
  };
  toolbar.appendChild(btn);
}