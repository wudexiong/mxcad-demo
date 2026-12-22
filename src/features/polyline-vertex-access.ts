// src/features/polyline-vertex-access.ts — 功能模块：多段线顶点遍历：numVerts() + getPointAt(i)（顶点坐标，返回 {val,ret}）+ getBulgeAt(i)（顶点鼓度）
// 知识点 id: polyline-vertex-access（agent 训练语料）｜ 生成: 2026-12-22T07:04:44.392Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPolylineVertexAccess() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画多段线（含圆弧段 bulge）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(50, 0, 0));
  pl.addVertexAt(new McGePoint3d(100, 0, 0), 0.5); // 圆弧段（鼓度 0.5）
  pl.isClosed = true;
  mxcad.drawEntity(pl);
  mxcad.updateDisplay();

  // ② 遍历顶点（坑：getPointAt(i) 返回 { val, ret }；numVerts 是顶点数）
  const n = pl.numVerts();
  for (let i = 0; i < n; i++) {
    const pt = pl.getPointAt(i).val;
    const bulge = pl.getBulgeAt(i); // 该顶点到下一顶点的鼓度（0=直线）
    MxFun.acutPrintf(`顶点${i}: (${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) bulge=${bulge.toFixed(2)}`);
  }

  // ③ 起点/终点（坑：闭合多段线末点=首点，索引 0 和 numVerts-1）
  const start = pl.getPointAt(0).val;
  const end = pl.getPointAt(n - 1).val;
  MxFun.acutPrintf(`起点 (${start.x}, ${start.y}) 终点 (${end.x}, ${end.y})`);
}

export function setupPolylineVertexAccess(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "多段线顶点遍历：numVer";
  btn.onclick = () => {
    runPolylineVertexAccess().catch((e) => console.error("[polyline-vertex-access]", e));
  };
  toolbar.appendChild(btn);
}