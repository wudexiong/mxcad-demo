// src/features/curve-sampling-getSamplePoints.ts — 功能模块：曲线离散：getSamplePoints(间距) 采样 → McDbPolyline.addVertexAt 构建折线
// 知识点 id: curve-sampling-getSamplePoints（agent 训练语料）｜ 生成: 2026-12-22T05:36:20.612Z｜ generatedBy: template
import { MxCpp, McDbCircle, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurveSamplingGetSamplePoints() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一个圆（作为被离散的曲线）
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 100;
  mxcad.drawEntity(circle);

  // ② 采样曲线：getSamplePoints(近似误差) 沿曲线采样（坑：参数是近似误差，越小点越密）
  const resBuf = circle.getSamplePoints(0.1);
  if (resBuf.GetCount() === 0) throw new Error("采样为空");
  const points = resBuf.GetPoints();          // McGePoint3dArray

  // ③ 从采样点构建多段线（离散曲线 → 折线逼近）
  const pl = new McDbPolyline();
  points.forEach((val) => pl.addVertexAt(val));   // 逐点加顶点
  mxcad.drawEntity(pl);

  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupCurveSamplingGetSamplePoints(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "曲线离散：getSample";
  btn.onclick = () => {
    runCurveSamplingGetSamplePoints().catch((e) => console.error("[curve-sampling-getSamplePoints]", e));
  };
  toolbar.appendChild(btn);
}