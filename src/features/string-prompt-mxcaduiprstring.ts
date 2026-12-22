// src/features/string-prompt-mxcaduiprstring.ts — 功能模块：字符串输入：MxCADUiPrString + go() 返回 string|null（标注文字覆盖/样式名）+ setKeyWords 清关键字 + value() 读值
// 知识点 id: string-prompt-mxcaduiprstring（agent 训练语料）｜ 生成: 2026-12-22T09:20:16.750Z｜ generatedBy: template
import { MxCADUiPrString, MxCADUiPrKeyWord, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runStringPromptMxcaduiprstring() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 字符串输入（坑：go() 返回 string | null；value() 读值）
  const getString = new MxCADUiPrString();
  getString.clearLastInputPoint();
  getString.setMessage("输入标注文字<旧值>"); // 提示文字（可带默认值占位）
  getString.setKeyWords("");                   // 坑：空串清空关键字（防残留）
  const val = await getString.go();            // 坑：返回 string | null
  if (typeof val !== "string") return;         // 判空：用 typeof（非 !val——空串合法）
  const text = getString.value();              // 读当前字符串

  // ② 用字符串（如标注文字覆盖 / 样式名）
  MxFun.acutPrintf("标注文字 = " + text);

  // ③ 配合关键字（真实命令 _dimangular：T=输入标注文字）
  const getPoint = new MxCADUiPrKeyWord();
  getPoint.setMessage("输入选项");
  getPoint.setKeyWords("[文字(T)/角度(A)]");
  await getPoint.go();
  if (getPoint.isKeyWordPicked("T")) {
    const gs = new MxCADUiPrString();
    gs.setMessage("输入标注文字");
    const t = await gs.go();
    if (typeof t === "string") MxFun.acutPrintf("文字覆盖 = " + t);
  }
}

export function setupStringPromptMxcaduiprstring(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "字符串输入：MxCADUiP";
  btn.onclick = () => {
    runStringPromptMxcaduiprstring().catch((e) => console.error("[string-prompt-mxcaduiprstring]", e));
  };
  toolbar.appendChild(btn);
}