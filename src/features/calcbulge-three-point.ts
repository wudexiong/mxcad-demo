// src/features/calcbulge-three-point.ts — 功能模块：鼓度计算：MxCADUtility.calcBulge(起点,中点,终点) 过三点圆弧鼓度 {val,ret} + val>0 逆时针（改弧段后 setBulgeAt 重算）
// 知识点 id: calcbulge-three-point（agent 训练语料）｜ 生成: 2026-12-22T08:38:35.058Z｜ generatedBy: template
import { MxCADUtility, MxCpp, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCalcbulgeThreePoint() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 过三点求鼓度（坑：返回 {val, ret}；val 是鼓度，ret 是否有效）
  const startPt = new McGePoint3d(0, 0, 0);
  const midPt = new McGePoint3d(10, 10, 0); // 弧上一点（非起点/终点）
  const endPt = new McGePoint3d(20, 0, 0);
  const { val: bulge, ret } = MxCADUtility.calcBulge(startPt, midPt, endPt);
  if (!ret) return;
  // bulge = tan(θ/4)，θ 为弧含角；bulge=1 即 180° 半圆弧

  // ② 符号 = 方向（坑：val>0 逆时针，val<0 顺时针）
  const isClockwise = bulge > 0; // 真=顺时针

  // ③ 构造多段线弧段 + 写鼓度
  const pl = new McDbPolyline();
  pl.addVertexAt(startPt, bulge); // 起点带鼓度 → 该段为弧
  pl.addVertexAt(endPt, 0);       // 终点（直线段）
  mxcad.drawEntity(pl);

  // ④ 改弧段端点后必须重算鼓度（弧中点取夹点 at(2)）
  const midPt2 = pl.getGripPoints().at(2);
  const newBulge = MxCADUtility.calcBulge(startPt, midPt2, endPt).val;
  pl.setBulgeAt(0, newBulge); // 重写第 0 段鼓度
  mxcad.updateDisplay();
}

export function setupCalcbulgeThreePoint(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "鼓度计算：MxCADUtil";
  btn.onclick = () => {
    runCalcbulgeThreePoint().catch((e) => console.error("[calcbulge-three-point]", e));
  };
  toolbar.appendChild(btn);
}