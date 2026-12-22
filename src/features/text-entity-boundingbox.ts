// src/features/text-entity-boundingbox.ts — 功能模块：文字实体包围盒：getTextEntityBox(mText, false) 测量文字宽高（先设 textString）
// 知识点 id: text-entity-boundingbox（agent 训练语料）｜ 生成: 2026-12-22T07:52:11.592Z｜ generatedBy: template
import { McDbText, McGePoint3d, MxCpp, MxCADUtility, McDbLine } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTextEntityBoundingbox() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建文字实体（位置 + 字高）
  const mText = new McDbText();
  mText.position = new McGePoint3d(0, 0, 0);
  mText.height = 3;
  mText.textString = "MxCAD 文字宽度测量"; // 坑：必须先设文字内容（字体度量依赖文本串）
  mxcad.drawEntity(mText); // 文字须在数据库中（有字体上下文）

  // ② 测量文字包围盒（返回 {minPt, maxPt, ret}；isTrimLastSpace=false 不去尾部空格）
  const box = MxCADUtility.getTextEntityBox(mText, false);
  if (!box.ret) { MxFun.acutPrintf("测量失败"); return; }
  const { minPt, maxPt } = box;

  // ③ 计算宽/高（maxPt-minPt）
  const width = maxPt.x - minPt.x;
  const height = maxPt.y - minPt.y;

  // ④ 画包围盒
  const rect = new McDbLine(new McGePoint3d(minPt.x, minPt.y, 0), new McGePoint3d(maxPt.x, maxPt.y, 0));
  mxcad.drawEntity(rect);
  mxcad.updateDisplay();
  MxFun.acutPrintf(`文字宽 ${width.toFixed(1)}，高 ${height.toFixed(1)}，盒 (${minPt.x.toFixed(1)}, ${minPt.y.toFixed(1)}) ~ (${maxPt.x.toFixed(1)}, ${maxPt.y.toFixed(1)})`);
}

export function setupTextEntityBoundingbox(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文字实体包围盒：getTex";
  btn.onclick = () => {
    runTextEntityBoundingbox().catch((e) => console.error("[text-entity-boundingbox]", e));
  };
  toolbar.appendChild(btn);
}