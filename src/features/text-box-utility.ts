// src/features/text-box-utility.ts — 功能模块：文字包围盒：MxCADUtility.getTextEntityBox(mText) → {minPt, maxPt} 取宽高
// 知识点 id: text-box-utility（agent 训练语料）｜ 生成: 2026-12-25T02:02:00.654Z｜ generatedBy: template
import { MxCpp, McDbText, McGePoint3d, McGeVector3d, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTextBoxUtility() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建文字（坑：textString 设内容）
  const mText = new McDbText();
  mText.position = new McGePoint3d(100, 50, 0);
  mText.height = 2.5;
  mText.textString = "MxCAD 文字";

  // ② 文字包围盒（坑：入参是 McDbEntity，第二参 trim 尾空格）
  const boundingBox = MxCADUtility.getTextEntityBox(mText, false);
  const { minPt, maxPt, ret } = boundingBox;

  // ③ 计算宽高（坑：maxPt 右上 / minPt 左下，用 distanceTo 量）
  const end = maxPt.clone();                       // 右上角
  const start = new McGePoint3d(minPt.x, end.y);   // 左上角
  const width = start.distanceTo(end);             // 宽
  const height = start.distanceTo(minPt);          // 高

  console.log("宽:", width, "高:", height, "有效:", ret);
}

export function setupTextBoxUtility(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文字包围盒：MxCADUti";
  btn.onclick = () => {
    runTextBoxUtility().catch((e) => console.error("[text-box-utility]", e));
  };
  toolbar.appendChild(btn);
}