// src/features/bulge-to-arc-center.ts — 功能模块：凸度→圆心：start/end/bulge 反算弧圆心（distanceTo + perpVector + normalize + mult）
// 知识点 id: bulge-to-arc-center（agent 训练语料）｜ 生成: 2026-12-25T04:27:38.814Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d, McDbArc } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runBulgeToArcCenter() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画带弧段多段线（坑：setBulgeAt(index, bulge)；bulge=1 半圆）
  const startPt = new McGePoint3d(0, 0, 0);
  const endPt = new McGePoint3d(50, 0, 0);
  const bulge = 1.0;
  const pl = new McDbPolyline();
  pl.addVertexAt(0, startPt);
  pl.addVertexAt(1, endPt);
  pl.setBulgeAt(0, bulge);
  mxcad.drawEntity(pl);

  // ② 凸度→圆心（坑：bulge=0 除零——须先判 Math.abs(bulge) > 0）
  function calculateCenter(start: McGePoint3d, end: McGePoint3d, bulge: number): McGePoint3d {
    const dist = start.distanceTo(end);          // 弦长
    const dx = dist / 2;                          // 半弦
    const dy = dx * bulge;                        // 弓高
    const r = (dx * dx + dy * dy) / (2 * dy);     // 半径
    const midX = (start.x + end.x) / 2;           // 弦中点
    const midY = (start.y + end.y) / 2;
    return new McGePoint3d(midX, midY).addvec(
      end.clone().sub(start).perpVector().normalize().mult(r - dy) // 中垂线偏移 (r-dy)
    );
  }

  const center = calculateCenter(startPt, endPt, bulge);
  console.log("凸度弧圆心:", center.x.toFixed(2), center.y.toFixed(2)); // 25.00 0.00
  console.log("弧半径:", center.distanceTo(startPt).toFixed(2));       // 25.00

  // ③ 验证：McDbArc.computeArc 三点建弧，圆心一致（坑：半圆中点 (25,25)）
  const arc = new McDbArc();
  arc.computeArc(0, 0, 25, 25, 50, 0);
  console.log("McDbArc 圆心:", arc.center.x.toFixed(2), arc.center.y.toFixed(2)); // 25.00 0.00

  mxcad.updateDisplay();
}

export function setupBulgeToArcCenter(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "凸度→圆心：start/en";
  btn.onclick = () => {
    runBulgeToArcCenter().catch((e) => console.error("[bulge-to-arc-center]", e));
  };
  toolbar.appendChild(btn);
}