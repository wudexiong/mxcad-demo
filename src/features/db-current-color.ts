// src/features/db-current-color.ts — 功能模块：当前颜色：setCurrentlyColorIndex/setCurrentlyTrueColor + getCurrentlyColorIndex 读写
// 知识点 id: db-current-color（agent 训练语料）｜ 生成: 2026-12-25T04:51:14.803Z｜ generatedBy: template
import { MxCpp, McDbCircle, McCmColor, ColorIndexType } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDbCurrentColor() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();

  // ① 设当前颜色索引（坑：setCurrentlyColorIndex(ColorIndexType)，kRed=1/kBylayer=256）
  db.setCurrentlyColorIndex(ColorIndexType.kRed);
  console.log("当前颜色索引:", db.getCurrentlyColorIndex()); // 1

  // ② 设当前真彩色（坑：setCurrentlyTrueColor(new McCmColor(r,g,b))）
  db.setCurrentlyTrueColor(new McCmColor(0, 255, 0));
  console.log("当前真彩 CSS:", db.getCurrentlyTrueColor().getColorValue()); // rgb(0,255,0)

  // ③ 画实体用当前色（坑：colorIndex=kBylayer 随图层，不随当前色；显式用当前索引才用当前色）
  const circle = new McDbCircle(0, 0, 0, 10);
  circle.colorIndex = db.getCurrentlyColorIndex(); // 当前索引色
  mxcad.drawEntity(circle);
  mxcad.updateDisplay();
}

export function setupDbCurrentColor(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "当前颜色：setCurren";
  btn.onclick = () => {
    runDbCurrentColor().catch((e) => console.error("[db-current-color]", e));
  };
  toolbar.appendChild(btn);
}