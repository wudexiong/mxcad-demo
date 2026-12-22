// src/features/pattern-fill-builderhatch-point.ts — 功能模块：图案填充：builderHatchFromPoint（闭合区域内一点）+ addPatternDefinition + drawPatternDefinition + drawHatch
// 知识点 id: pattern-fill-builderhatch-point（agent 训练语料）｜ 生成: 2026-12-22T04:50:10.319Z｜ generatedBy: template
import { MxCpp, McDbCircle, McGePoint3d, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPatternFillBuilderhatchPoint() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一个闭合区域（圆）——填充需要闭合边界
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 120;
  mxcad.drawEntity(circle);

  // ② 从闭合区域内一点构建 hatch（坑：点须严格内部，否则返回 null）
  const hatch = MxCADUtility.builderHatchFromPoint(circle.center);   // 圆心严格在圆内
  if (!hatch) throw new Error("未找到闭合区域");

  // ③ 注册 .pat 图案定义 + 设当前图案
  //    定义串：((角度, 基点x,基点y, 偏移x,偏移y, [划长,空长…]))——每 (…) 一条线；45° 斜线、间距 0.125
  mxcad.addPatternDefinition("MyHatchPattern1", "((45, 0,0, 0,0.125))");
  mxcad.drawPatternDefinition = "MyHatchPattern1";   // 当前图案（后续 drawHatch 用它）

  // ④ 图案角度 + 落图（drawHatch 带比例）
  hatch.patternAngle = 0;                             // 图案旋转角
  mxcad.drawHatch(hatch, 2);                          // 比例 2（dPatternScale）
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupPatternFillBuilderhatchPoint(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "图案填充：builderHa";
  btn.onclick = () => {
    runPatternFillBuilderhatchPoint().catch((e) => console.error("[pattern-fill-builderhatch-point]", e));
  };
  toolbar.appendChild(btn);
}