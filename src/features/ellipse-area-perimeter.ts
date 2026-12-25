// src/features/ellipse-area-perimeter.ts — 功能模块：椭圆面积/周长：majorAxis/radiusRatio → a/b + area = πab + Ramanujan 周长近似
// 知识点 id: ellipse-area-perimeter（agent 训练语料）｜ 生成: 2026-12-25T02:43:28.947Z｜ generatedBy: template
import { McDbEllipse, McGePoint3d, McGeVector3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEllipseAreaPerimeter() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建完整椭圆（坑：majorAxis 是主轴向量，长度 = 2a；radiusRatio = b/a）
  const ellipse = new McDbEllipse();
  ellipse.center = new McGePoint3d(0, 0, 0);
  ellipse.majorAxis = new McGeVector3d(50, 0, 0);  // |majorAxis|=50 → a=25
  ellipse.radiusRatio = 0.5;                        // b = a * 0.5 = 12.5
  ellipse.startAngle = 0;
  ellipse.endAngle = Math.PI * 2;                   // 完整椭圆
  mxcad.drawEntity(ellipse);

  // ② 完整椭圆判定（坑：startAngle=0 && endAngle=2π）
  const isFull = ellipse.startAngle === 0 && ellipse.endAngle === Math.PI * 2;

  // ③ 半轴（坑：a = |majorAxis| / 2，b = a * radiusRatio）
  const a = Math.sqrt(ellipse.majorAxis.x ** 2 + ellipse.majorAxis.y ** 2) / 2;
  const b = a * ellipse.radiusRatio;

  // ④ 面积 = πab
  const area = Math.PI * a * b;

  // ⑤ Ramanujan 周长近似（坑：椭圆周长无解析闭式）
  const h = ((a - b) / (a + b)) ** 2;
  const length = Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));

  MxFun.acutPrintf(`完整=${isFull} 半长轴=${a} 半短轴=${b} 面积=${area} 周长≈${length}`);
  mxcad.updateDisplay();
}

export function setupEllipseAreaPerimeter(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "椭圆面积/周长：majorA";
  btn.onclick = () => {
    runEllipseAreaPerimeter().catch((e) => console.error("[ellipse-area-perimeter]", e));
  };
  toolbar.appendChild(btn);
}