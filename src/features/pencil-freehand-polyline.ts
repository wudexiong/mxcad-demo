// src/features/pencil-freehand-polyline.ts — 功能模块：铅笔手绘：McDbPolyline + interval 采样 addVertexAt + setUserDraw 预览 + viewCoordLong2Cad 阈值
// 知识点 id: pencil-freehand-polyline（agent 训练语料）｜ 生成: 2026-12-22T06:29:48.584Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPencilFreehandPolyline() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 屏幕像素 → CAD 单位阈值（坑：手绘抖动过滤，20px 内不加点）
  const min = MxFun.viewCoordLong2Cad(20);

  // ② 模拟铅笔轨迹：按阈值过滤采样点（真实实现用 setInterval(20) 定时采样）
  const pts = [
    new McGePoint3d(0, 0, 0), new McGePoint3d(5, 5, 0), new McGePoint3d(20, 20, 0),
    new McGePoint3d(30, 40, 0), new McGePoint3d(60, 45, 0),
  ];
  const pl = new McDbPolyline();
  let start: McGePoint3d | null = null;
  for (const pt of pts) {
    if (start && start.distanceTo(pt) < min) continue;   // 坑：小于阈值跳过（抖动过滤）
    pl.addVertexAt(pt);
    start = pt;
  }
  mxcad.drawEntity(pl);
  mxcad.updateDisplay();
}

export function setupPencilFreehandPolyline(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "铅笔手绘：McDbPolyl";
  btn.onclick = () => {
    runPencilFreehandPolyline().catch((e) => console.error("[pencil-freehand-polyline]", e));
  };
  toolbar.appendChild(btn);
}