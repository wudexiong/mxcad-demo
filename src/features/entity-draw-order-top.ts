// src/features/entity-draw-order-top.ts — 功能模块：显示顺序置顶：getMinMaxDrawOrder() 取 {minDrawOrder, maxDrawOrder} + drawOrder = maxDrawOrder + 1
// 知识点 id: entity-draw-order-top（agent 训练语料）｜ 生成: 2026-12-25T02:37:22.244Z｜ generatedBy: template
import { McDbCircle, McDbText, McGePoint3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEntityDrawOrderTop() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();

  // ① 画两个重叠实体（先画的在下）
  const circleId = mxcad.drawEntity(new McDbCircle(0, 0, 0, 30));
  const text = new McDbText();
  text.textString = "MxCAD";
  text.position = new McGePoint3d(-10, -3, 0);
  text.height = 6;
  mxcad.drawEntity(text);

  // ② 取当前空间显示顺序范围（坑：返回 {minDrawOrder, maxDrawOrder}，直接取字段）
  const { minDrawOrder, maxDrawOrder } = db.currentSpace.getMinMaxDrawOrder();

  // ③ 把圆置顶（坑：drawOrder = maxDrawOrder + 1，越大越靠上）
  const circle = circleId.getMcDbEntity();
  if (circle) circle.drawOrder = maxDrawOrder + 1;
  mxcad.updateDisplay();

  const after = circleId.getMcDbEntity();
  MxFun.acutPrintf(`显示顺序: min=${minDrawOrder} max=${maxDrawOrder} 圆置顶后=${after?.drawOrder}`);
}

export function setupEntityDrawOrderTop(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "显示顺序置顶：getMinM";
  btn.onclick = () => {
    runEntityDrawOrderTop().catch((e) => console.error("[entity-draw-order-top]", e));
  };
  toolbar.appendChild(btn);
}