// src/features/measure-area-hatch-getarea-zero.ts — 功能模块：面积测量与填充：getArea() 对有效区域返回 0 → 手算回退（πr²/椭圆 πab/Ramanujan）+ drawPathToHatch
// 知识点 id: measure-area-hatch-getarea-zero（agent 训练语料）｜ 生成: 2026-12-22T03:43:14.277Z｜ generatedBy: template
import { MxCpp, McDbCircle, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMeasureAreaHatchGetareaZero() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 圆：getArea() 对有效圆可能返回 0 → 回退手算 πr²（周长 2πr）
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 100;
  mxcad.drawEntity(circle);
  let area = circle.getArea().val;
  if (area === 0) area = Math.PI * Math.pow(circle.radius, 2);   // 坑：getArea()=0 回退
  let length = circle.getLength().val;
  if (length === 0) length = 2 * Math.PI * circle.radius;

  // ② 圆填充（剖面线）：pathMoveTo + pathCircle + drawPathToHatch
  mxcad.pathMoveTo(circle.center.x, circle.center.y);
  mxcad.pathCircle(circle.center.x, circle.center.y, circle.radius);
  const hatch = mxcad.drawPathToHatch().getMcDbEntity();

  // ③ 闭合多段线：getArea() 一般有效（闭合区域可直接求）
  const rect = new McDbPolyline();
  [[0, 0], [300, 0], [300, 200], [0, 200]].forEach(([x, y]) => rect.addVertexAt(new McGePoint3d(x, y, 0)));
  rect.isClosed = true;
  const rectArea = rect.getArea().val;   // 闭合多段线 getArea 有效
  mxcad.drawEntity(rect);
  mxcad.zoomAll();
}

export function setupMeasureAreaHatchGetareaZero(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "面积测量与填充：getAre";
  btn.onclick = () => {
    runMeasureAreaHatchGetareaZero().catch((e) => console.error("[measure-area-hatch-getarea-zero]", e));
  };
  toolbar.appendChild(btn);
}