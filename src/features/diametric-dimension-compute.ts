// src/features/diametric-dimension-compute.ts — 功能模块：直径标注：new McDbDiametricDimension + compute(实体, 拾取点) + drawEntity 落图
// 知识点 id: diametric-dimension-compute（agent 训练语料）｜ 生成: 2026-12-22T05:25:49.720Z｜ generatedBy: template
import { MxCpp, McDbCircle, McDbDiametricDimension, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDiametricDimensionCompute() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一个圆（被标注对象）
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 100;
  mxcad.drawEntity(circle);

  // ② 手工构建直径标注：new McDbDiametricDimension + dimensionStyle + compute(实体, 点)
  const dim = new McDbDiametricDimension();
  dim.dimensionStyle = mxcad.database.getCurrentlyDimStyleId();   // 当前标注样式
  const onCircle = new McGePoint3d(100, 0, 0);                    // 圆上一点（弦点）
  dim.compute(circle, onCircle);                                  // 坑：compute 定 chordPoint/farChordPoint 对径点

  // ③ 落图（与径向同路径：drawEntity 落图）
  mxcad.drawEntity(dim);
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupDiametricDimensionCompute(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "直径标注：new McDbD";
  btn.onclick = () => {
    runDiametricDimensionCompute().catch((e) => console.error("[diametric-dimension-compute]", e));
  };
  toolbar.appendChild(btn);
}