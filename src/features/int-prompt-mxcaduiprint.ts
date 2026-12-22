// src/features/int-prompt-mxcaduiprint.ts — 功能模块：整数输入：MxCADUiPrInt + go() 返回整数（number|null）+ value() 读值（阵列行/列数等数量参数）
// 知识点 id: int-prompt-mxcaduiprint（agent 训练语料）｜ 生成: 2026-12-22T07:23:40.008Z｜ generatedBy: template
import { MxCADUiPrInt, MxCpp, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runIntPromptMxcaduiprint() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 整数输入（坑：go() 返回整数 | null；value() 读值）
  const getInt = new MxCADUiPrInt();
  getInt.setMessage("输入复制份数");
  const val = await getInt.go(); // 坑：返回 number | null（null=放弃）
  if (!val) { MxFun.acutPrintf("已放弃"); return; }
  const count = getInt.value(); // 整数

  // ② 用整数控制复制份数（如阵列列数）
  for (let i = 0; i < count; i++) {
    const line = new McDbLine(new McGePoint3d(i * 30, 0, 0), new McGePoint3d(i * 30 + 20, 0, 0));
    mxcad.drawEntity(line);
  }
  mxcad.updateDisplay();
  MxFun.acutPrintf(`复制 ${count} 份`);
}

export function setupIntPromptMxcaduiprint(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "整数输入：MxCADUiPr";
  btn.onclick = () => {
    runIntPromptMxcaduiprint().catch((e) => console.error("[int-prompt-mxcaduiprint]", e));
  };
  toolbar.appendChild(btn);
}