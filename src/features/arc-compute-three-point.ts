// src/features/arc-compute-three-point.ts — 功能模块：三点建弧：McDbArc.computeArc(x1,y1,x2,y2,x3,y3) + getGripPoints() 取弧中点（自动凸度）
// 知识点 id: arc-compute-three-point（agent 训练语料）｜ 生成: 2026-12-25T03:49:21.817Z｜ generatedBy: template
import { McDbArc, McGePoint3d, MxCpp, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runArcComputeThreePoint() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 三个点（起点/任意点/终点）
  const startPt = new McGePoint3d(0, 0, 0);
  const pt = new McGePoint3d(25, 25, 0);
  const nextPt = new McGePoint3d(50, 0, 0);

  // ② 三点建弧（坑：computeArc 按起/中/终 3 点算弧）
  const arc = new McDbArc();
  arc.computeArc(startPt.x, startPt.y, pt.x, pt.y, nextPt.x, nextPt.y);
  mxcad.drawEntity(arc);

  // ③ 取弧中点（坑：getGripPoints().at(2) 是弧中点，需判空）
  const midPt = arc.getGripPoints().at(2);
  if (!midPt) throw new Error("未取到弧中点");
  console.log("弧中点:", `(${midPt.x},${midPt.y})`);

  // ④ 中点算凸度（坑：calcBulge(start, mid, end) 用中点算凸度）
  const bulge = MxCADUtility.calcBulge(startPt, midPt, nextPt).val;
  console.log("凸度:", bulge);

  // ⑤ 读弧参数（坑：computeArc 后 center/radius/startAngle/endAngle 可得）
  console.log("圆心:", `(${arc.center.x},${arc.center.y})`, "半径:", arc.radius);

  mxcad.updateDisplay();
}

export function setupArcComputeThreePoint(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "三点建弧：McDbArc.c";
  btn.onclick = () => {
    runArcComputeThreePoint().catch((e) => console.error("[arc-compute-three-point]", e));
  };
  toolbar.appendChild(btn);
}