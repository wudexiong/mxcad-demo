// src/features/arc-ellipse-params.ts — 功能模块：圆弧/椭圆参数：McDbArc center/radius/startAngle/endAngle + McDbEllipse majorAxis/radiusRatio
// 知识点 id: arc-ellipse-params（agent 训练语料）｜ 生成: 2026-12-24T05:58:58.936Z｜ generatedBy: template
import { MxCpp, McDbArc, McDbCircle, McDbEllipse, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runArcEllipseParams() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 圆弧（坑：角度弧度，angleTo 求角）
  const center = new McGePoint3d(50, 50, 0);
  const startPoint = new McGePoint3d(50, 80, 0);
  const endPoint = new McGePoint3d(80, 50, 0);
  const arc = new McDbArc();
  arc.center = center;
  arc.radius = center.sub(startPoint).length();  // 圆心到起点距
  arc.startAngle = angleTo(center.x, center.y, startPoint.x, startPoint.y); // 弧度
  arc.endAngle = angleTo(center.x, center.y, endPoint.x, endPoint.y);

  // ② 圆
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(200, 50, 0);
  circle.radius = 30;

  // ③ 椭圆（坑：majorAxis 是向量，radiusRatio = 短/长半轴比）
  const ellipse = new McDbEllipse();
  ellipse.center = new McGePoint3d(300, 50, 0);
  ellipse.majorAxis = new McGeVector3d(40, 0, 0);  // 长半轴向量
  ellipse.minorAxis = new McGeVector3d(0, 20, 0);  // 短半轴向量
  // 或构造：new McDbEllipse(300,50,0, 40,0,0, 0.5, 0, 2*Math.PI)  // radiusRatio=0.5
  const radiusRatio = ellipse.minorAxis.length() / ellipse.majorAxis.length(); // 0.5

  // ④ 信息读（list.ts Mx_List 实测）
  console.log("弧 圆心:", arc.center.x, "半径:", arc.radius);
  console.log("弧 起角(度):", radToDeg(arc.startAngle), "终角(度):", radToDeg(arc.endAngle));
  console.log("弧长:", arc.getLength().val);
  const isFullEllipse = ellipse.startAngle === 0 && ellipse.endAngle === 2 * Math.PI; // 全椭圆判断

  mxcad.drawEntity(arc); mxcad.drawEntity(circle); mxcad.drawEntity(ellipse);
  mxcad.updateDisplay();
}

export function setupArcEllipseParams(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "圆弧/椭圆参数：McDbAr";
  btn.onclick = () => {
    runArcEllipseParams().catch((e) => console.error("[arc-ellipse-params]", e));
  };
  toolbar.appendChild(btn);
}