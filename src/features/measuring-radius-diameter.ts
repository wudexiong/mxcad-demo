// src/features/measuring-radius-diameter.ts — 功能模块：半径测量：AddMcDbEntityTypes 过滤 + instanceof 圆/弧 → radius + getClosestPointTo 最近点
// 知识点 id: measuring-radius-diameter（agent 训练语料）｜ 生成: 2026-12-22T06:35:17.134Z｜ generatedBy: template
import { MxCpp, McDbArc, McDbCircle, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMeasuringRadiusDiameter() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画圆（作为测量对象）
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 50;
  const circleId = mxcad.drawEntity(circle);
  mxcad.updateDisplay();

  // ② 过滤类型（坑：AddMcDbEntityTypes 逗号串限定可选实体类型）
  const resBuf = new MxCADResbuf();
  resBuf.AddMcDbEntityTypes("CIRCLE,ARC");

  // ③ 测半径：instanceof 圆/弧 → ent.radius（直径 = radius * 2）
  const ent = circleId.getMcDbEntity();
  if (ent instanceof McDbCircle || ent instanceof McDbArc) {
    // 坑：getClosestPointTo(点, false) 返回 { val, ret }（曲线最近点，画半径线端点用）
    const { val, ret } = ent.getClosestPointTo(new McGePoint3d(50, 0, 0), false);
    MxFun.acutPrintf(`半径 = ${ent.radius} 直径 = ${ent.radius * 2}`);
  }
}

export function setupMeasuringRadiusDiameter(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "半径测量：AddMcDbEn";
  btn.onclick = () => {
    runMeasuringRadiusDiameter().catch((e) => console.error("[measuring-radius-diameter]", e));
  };
  toolbar.appendChild(btn);
}