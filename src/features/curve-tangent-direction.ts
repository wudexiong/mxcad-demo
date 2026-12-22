// src/features/curve-tangent-direction.ts — 功能模块：曲线切线方向：getFirstDeriv(pt) 取切向量（直线/圆弧端点切线，测沿曲线）
// 知识点 id: curve-tangent-direction（agent 训练语料）｜ 生成: 2026-12-22T08:15:26.227Z｜ generatedBy: template
import { McDbArc, McDbLine, McGePoint3d, McGeVector3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurveTangentDirection() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建弧（端点切线可测）
  const arc = new McDbArc(new McGePoint3d(0, 0, 0), 10, 0, Math.PI / 2);
  arc.setDatabase(mxcad.getDatabase());
  mxcad.drawEntity(arc);

  // ② 取弧起点切向量（getFirstDeriv 返回 {val, ret}，用 .val）
  const start = arc.getStartPoint().val;
  const tangent = arc.getFirstDeriv(start); // 坑：返回 {val, ret}，不是 McGeVector3d
  if (!tangent.ret) { MxFun.acutPrintf("取切向量失败"); return; }
  const dir = tangent.val.normalize(); // 单位化（切向量长度=参数化速度）

  // ③ 用切向量画端点切线（起点 → 起点+方向×长度）
  const len = 15;
  const tip = start.clone().addvec(dir.clone().mult(len));
  const tangentLine = new McDbLine(start.clone(), tip);
  mxcad.drawEntity(tangentLine);

  // ④ 反向（拖拽/箭头朝参数减小方向用 .negate()）
  const revDir = dir.clone().negate();
  MxFun.acutPrintf(`切线方向 (${dir.x.toFixed(2)}, ${dir.y.toFixed(2)})，反向 (${revDir.x.toFixed(2)}, ${revDir.y.toFixed(2)})`);
  mxcad.updateDisplay();
}

export function setupCurveTangentDirection(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "曲线切线方向：getFirs";
  btn.onclick = () => {
    runCurveTangentDirection().catch((e) => console.error("[curve-tangent-direction]", e));
  };
  toolbar.appendChild(btn);
}