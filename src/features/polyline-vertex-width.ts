// src/features/polyline-vertex-width.ts — 功能模块：多段线顶点线宽：getWidthsAt(i) → {val1, val2}（起点/端点宽度）+ setWidthsAt(i, w1, w2)
// 知识点 id: polyline-vertex-width（agent 训练语料）｜ 生成: 2026-12-25T02:30:45.735Z｜ generatedBy: template
import { McDbPolyline, McGePoint3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPolylineVertexWidth() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建带线宽的多段线（坑：addVertexAt 第 3/4 参是起点/端点宽，默认 0）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0), 0, 0, 2);      // 起点宽0 → 端点宽2
  pl.addVertexAt(new McGePoint3d(50, 0, 0), 0.5, 2, 3);   // 凸度0.5，宽2 → 3
  pl.addVertexAt(new McGePoint3d(80, 40, 0), 0, 3, 0);    // 终点宽3 → 0
  mxcad.drawEntity(pl);

  // ② 遍历顶点读线宽（坑：getWidthsAt 返回 {val1, val2, ret}，直接取 val1/val2）
  const n = pl.numVerts();
  for (let i = 0; i < n; i++) {
    const w = pl.getWidthsAt(i);
    const pt = pl.getPointAt(i).val;
    const bulge = pl.getBulgeAt(i);
    MxFun.acutPrintf(`顶点${i}: 起点宽${w.val1} 端点宽${w.val2} 有效${w.ret} 凸度${bulge} @(${pt.x},${pt.y})`);
  }

  // ③ 修改线宽（坑：setWidthsAt(i, 起点宽, 端点宽)）
  pl.setWidthsAt(0, 1, 1);
  const w0 = pl.getWidthsAt(0);
  MxFun.acutPrintf(`改后顶点0: 起点宽${w0.val1} 端点宽${w0.val2}`);

  mxcad.updateDisplay();
}

export function setupPolylineVertexWidth(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "多段线顶点线宽：getWid";
  btn.onclick = () => {
    runPolylineVertexWidth().catch((e) => console.error("[polyline-vertex-width]", e));
  };
  toolbar.appendChild(btn);
}