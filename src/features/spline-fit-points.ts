// src/features/spline-fit-points.ts — 功能模块：样条曲线：McDbSpline setFitPoints(degree/tolerance/tangents) + McGePoint3dArray
// 知识点 id: spline-fit-points（agent 训练语料）｜ 生成: 2026-12-24T07:18:21.277Z｜ generatedBy: template
import { MxCpp, McDbSpline, McGePoint3d, McGePoint3dArray, McGeVector3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runSplineFitPoints() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 拟合点数组（坑：McGePoint3dArray 用 append，非 JS 数组）
  const fitPoints = new McGePoint3dArray();
  fitPoints.append(new McGePoint3d(0, 0, 0));
  fitPoints.append(new McGePoint3d(30, 40, 0));
  fitPoints.append(new McGePoint3d(60, 10, 0));
  fitPoints.append(new McGePoint3d(90, 50, 0));

  // ② 起点切向（坑：startTangent/endTangent 是 McGeVector3d 单位向量）
  const startTangent = new McGeVector3d(1, 0, 0);
  const endTangent = new McGeVector3d(0, 1, 0);

  // ③ 设拟合数据（坑：setFitPoints 对象参数）
  const spline = new McDbSpline();
  spline.setFitPoints({
    degree: 3,                 // 三次样条
    fitTolerance: 0.0001,      // 拟合公差
    tangentsExist: true,       // 使用指定切线
    startTangent: startTangent,
    endTangent: endTangent,
    fitPoints: fitPoints,      // McGePoint3dArray
  });

  // ④ 读回（坑：getFitPoints 同结构对象）
  const data = spline.getFitPoints();
  console.log("degree:", data.degree, "公差:", data.fitTolerance, "切线存在:", data.tangentsExist);

  // ⑤ 起点实际切向（坑：getFirstDeriv 取切向量）
  const tangent = spline.getFirstDeriv(new McGePoint3d(0, 0, 0)).val;

  spline.lineweight = 0.5;
  mxcad.drawEntity(spline);
  mxcad.updateDisplay();
}

export function setupSplineFitPoints(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "样条曲线：McDbSplin";
  btn.onclick = () => {
    runSplineFitPoints().catch((e) => console.error("[spline-fit-points]", e));
  };
  toolbar.appendChild(btn);
}