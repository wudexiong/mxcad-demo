// src/features/text-alignment.ts — 功能模块：文字对齐：McDbText alignmentPoint + horizontalMode/verticalMode（TextHorzMode/TextVertMode）
// 知识点 id: text-alignment（agent 训练语料）｜ 生成: 2026-12-25T02:09:29.571Z｜ generatedBy: template
import { MxCpp, McDbText, McGePoint3d, McDb } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTextAlignment() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建文字（坑：alignmentPoint = position 对齐到插入点）
  const text = new McDbText();
  text.textString = "MxCAD 对齐文字";
  text.position = new McGePoint3d(100, 50, 0);
  text.alignmentPoint = text.position;  // 对齐点 = 插入点
  text.height = 2.5;

  // ② 对齐方式（坑：horizontalMode/verticalMode 用枚举）
  text.horizontalMode = McDb.TextHorzMode.kTextCenter;  // 水平居中
  text.verticalMode = McDb.TextVertMode.kTextVertMid;   // 垂直居中
  // 其它：kTextLeft=0/kTextRight=2/kTextAlign=3/kTextMid=4/kTextFit=5（水平）
  //       kTextBase=0/kTextBottom=1/kTextTop=3（垂直）

  console.log("水平:", text.horizontalMode, "垂直:", text.verticalMode);

  mxcad.drawEntity(text);
  mxcad.updateDisplay();
}

export function setupTextAlignment(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文字对齐：McDbText ";
  btn.onclick = () => {
    runTextAlignment().catch((e) => console.error("[text-alignment]", e));
  };
  toolbar.appendChild(btn);
}