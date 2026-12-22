// src/features/curve-arclength-parameterize.ts — 功能模块：曲线弧长参数：getLength + getDistAtPoint(弧长) + getPointAtDist(弧长处点) 沿曲线取点
// 知识点 id: curve-arclength-parameterize（agent 训练语料）｜ 生成: 2026-12-22T07:39:55.267Z｜ generatedBy: template
import { McDbCurve, McDbLine, McGePoint3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurveArclengthParameterize() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建一条测试曲线（直线 0,0 → 20,0，可换 McDbArc/McDbCircle）
  const curve = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(20, 0, 0));
  curve.setDatabase(mxcad.getDatabase());

  // ② 曲线总长（弧长）
  const length = curve.getLength().val; // 20（直线=欧氏距离；圆弧=沿线弧长）

  // ③ 曲线上某点的弧长位置（getDistAtPoint：弧长参数，非角度）
  const mid = new McGePoint3d(10, 0, 0);
  const distAtMid = curve.getDistAtPoint(mid).val; // 10（弧长处）
  const isStart = distAtMid < length / 2; // 靠近起点？

  // ④ 弧长 dist 处的点（getPointAtDist：弧长参数 → 点）
  const p10 = curve.getPointAtDist(10).val; // (10, 0, 0)
  const end = curve.getEndPoint().val; // (20, 0, 0)

  // ⑤ 画点标记（把弧长处取回的点落图）
  const marker = new McDbLine(new McGePoint3d(p10.x - 2, p10.y, 0), new McGePoint3d(p10.x + 2, p10.y, 0));
  mxcad.drawEntity(marker);
  mxcad.updateDisplay();
  MxFun.acutPrintf(`总长 ${length}，中点弧长 ${distAtMid}，弧长10处点 (${p10.x}, ${p10.y})，起点=${isStart}`);
}

export function setupCurveArclengthParameterize(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "曲线弧长参数：getLeng";
  btn.onclick = () => {
    runCurveArclengthParameterize().catch((e) => console.error("[curve-arclength-parameterize]", e));
  };
  toolbar.appendChild(btn);
}