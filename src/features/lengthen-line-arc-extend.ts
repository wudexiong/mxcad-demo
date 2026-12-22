// src/features/lengthen-line-arc-extend.ts — 功能模块：LENGTHEN 加长：直线端点沿方向延长（start.sub(end).normalize().mult(dist)）+ 圆弧改起点/终点角（getPointAtDist + isClockwise）
// 知识点 id: lengthen-line-arc-extend（agent 训练语料）｜ 生成: 2026-12-22T04:29:40.293Z｜ generatedBy: template
import { MxCpp, McDbLine, McDbArc, McGePoint3d, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLengthenLineArcExtend() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 直线：延长末端（end + (end-start).normalize() * dist）
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(200, 0, 0));
  const dist = 80;
  const startPoint = line.getStartPoint().val;
  const endPoint = line.getEndPoint().val;
  // 坑：方向 = 起点→终点归一化；改起点用 start.sub(end)，改终点用 end.sub(start)
  line.endPoint = endPoint.clone().addvec(endPoint.sub(startPoint).normalize().mult(dist));
  mxcad.drawEntity(line);

  // ② 圆弧：加长起点（改 startAngle 为"沿弧长走 dist 处"的极角）
  const arc = new McDbArc();
  arc.center = new McGePoint3d(300, 0, 0);
  arc.radius = 120;
  arc.startAngle = Math.PI * 0.5;   // 90°
  arc.endAngle = Math.PI * 1.5;     // 270°（逆时针下半圆）
  const delta = 60;
  const sp = arc.getStartPoint().val, ep = arc.getEndPoint().val;
  const mid = arc.getGripPoints().at(2);                  // 弧中点夹点（index 2）
  const bulge = MxCADUtility.calcBulge(sp, mid, ep).val;  // 三点 bulge → 顺/逆时针
  const isClockwise = bulge > 0;
  const circle = arc.clone();                             // 克隆成整圆（从起点起几乎一整圈）
  circle.endAngle = circle.startAngle - 0.0000001;
  const circleLength = circle.getLength().val;            // 周长
  const offsetPt = circle.getPointAtDist(isClockwise ? circleLength - delta : delta).val;
  arc.startAngle = Math.atan2(offsetPt.y - arc.center.y, offsetPt.x - arc.center.x);
  mxcad.drawEntity(arc);

  // ③ 拾取端判定（交互式）：isStart = getDistAtPoint(picked).val < length/2
  const length = arc.getLength().val;
  const isStart = arc.getDistAtPoint(new McGePoint3d(300, -60, 0)).val < length / 2;   // 靠近起点 → true
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupLengthenLineArcExtend(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "LENGTHEN 加长：直线";
  btn.onclick = () => {
    runLengthenLineArcExtend().catch((e) => console.error("[lengthen-line-arc-extend]", e));
  };
  toolbar.appendChild(btn);
}