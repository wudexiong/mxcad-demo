// src/features/text-mtext-entity-construct.ts — 功能模块：TEXT 单行 / MTEXT 多行实体构造：McDbMText 用 location（不是 position）+ contents 格式码 + 对齐/附着点枚举
// 知识点 id: text-mtext-entity-construct（agent 训练语料）｜ 生成: 2026-12-22T04:36:56.510Z｜ generatedBy: template
import { MxCpp, McDbText, McDbMText, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTextMtextEntityConstruct() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 单行文字：McDbText（position + textString + height + 对齐枚举）
  const text = new McDbText();
  text.textString = "单行文字 ABC";
  text.position = new McGePoint3d(0, 0, 0);      // 单行插入点
  text.alignmentPoint = text.position;           // 对齐点（horizontalMode/verticalMode 非默认时生效）
  text.height = 20;
  text.rotation = Math.PI / 12;                  // 15°（弧度）
  text.horizontalMode = McDb.TextHorzMode.kTextLeft;   // 0=左对齐
  text.verticalMode = McDb.TextVertMode.kTextBottom;   // 1=底部对齐
  mxcad.drawEntity(text);

  // ② 多行文字：McDbMText（坑：插入点是 location，不是 position）
  const mtext = new McDbMText();
  mtext.contents = "第一行\\P第二行";              // \P 是段落换行（格式码）；也可 \f 字体/\H 高度
  mtext.location = new McGePoint3d(0, 60, 0);    // 坑：McDbMText 用 location！
  mtext.textHeight = 20;
  mtext.width = 150;                             // 换行宽度（超宽自动换行）
  mtext.attachment = McDb.AttachmentPoint.kTopLeft;  // 1=左上附着点（1..9 九宫格）
  mtext.reCompute();                             // 重算格式码对显示的影响
  mxcad.drawEntity(mtext);

  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupTextMtextEntityConstruct(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "TEXT 单行 / MTEX";
  btn.onclick = () => {
    runTextMtextEntityConstruct().catch((e) => console.error("[text-mtext-entity-construct]", e));
  };
  toolbar.appendChild(btn);
}