// src/features/radial-dimension-compute.ts — 功能模块：径向标注：new McDbRadialDimension() + dim.compute(实体, 拾取点) 计算 + drawEntity 落图（非 drawDimRadial）+ center/chordPoint/leaderLength 手工参数
// 知识点 id: radial-dimension-compute（agent 训练语料）｜ 生成: 2026-12-22T05:16:13.584Z｜ generatedBy: template
import { MxCpp, McDbCircle, McDbRadialDimension, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runRadialDimensionCompute() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一个圆（被标注对象）
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 100;
  mxcad.drawEntity(circle);

  // ② 手工构建径向标注：new McDbRadialDimension + dimensionStyle + compute(实体, 点) 计算
  const dim = new McDbRadialDimension();
  dim.dimensionStyle = mxcad.database.getCurrentlyDimStyleId();   // 当前标注样式
  const onCircle = new McGePoint3d(100, 0, 0);                    // 圆上一点（引线起点/拾取点）
  dim.compute(circle, onCircle);                                  // 坑：compute 从实体+点计算标注几何

  // ③ 落图（径向标注走 drawEntity，不是 drawDimRadial）
  mxcad.drawEntity(dim);
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupRadialDimensionCompute(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "径向标注：new McDbR";
  btn.onclick = () => {
    runRadialDimensionCompute().catch((e) => console.error("[radial-dimension-compute]", e));
  };
  toolbar.appendChild(btn);
}