// src/features/donut-polyline-two-arcs.ts — 功能模块：DONUT 圆环：闭合多段线两段半圆弧（bulge=1），不是两个圆
// 知识点 id: donut-polyline-two-arcs（agent 训练语料）｜ 生成: 2026-12-22T03:28:23.629Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d, McGeVector3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDonutPolylineTwoArcs() {

  // —— DONUT 圆环：闭合多段线 + 两段半圆弧（自包含演示：画在原点）——
  const mxcad = MxCpp.getCurrentMxCAD();
  const center = new McGePoint3d(0, 0, 0);
  const inner = 60, outer = 120;              // 内径 / 外径
  const offset = Math.abs(inner - outer) / 4; // 环带厚度的一半
  const dist = Math.min(inner, outer);
  // 起/终点在 X 轴上，距圆心 dist/2 + offset（对称）
  const start = center.clone().addvec(McGeVector3d.kXAxis.clone().mult(dist / 2 + offset));
  const end = center.clone().addvec(McGeVector3d.kXAxis.clone().negate().mult(dist / 2 + offset));
  const pl = new McDbPolyline();
  const bulge = 1;                            // bulge=1 → 180° 半圆弧
  pl.addVertexAt(start, bulge);
  pl.addVertexAt(end, bulge);
  pl.addVertexAt(start, bulge);               // 显式补回起点（配合 isClosed）
  pl.isClosed = true;
  pl.constantWidth = offset * 2;              // 环带厚度 = |内径 - 外径| / 2
  mxcad.drawEntity(pl);
  mxcad.zoomAll();                            // 确保可见
}

export function setupDonutPolylineTwoArcs(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "DONUT 圆环：闭合多段线";
  btn.onclick = () => {
    runDonutPolylineTwoArcs().catch((e) => console.error("[donut-polyline-two-arcs]", e));
  };
  toolbar.appendChild(btn);
}