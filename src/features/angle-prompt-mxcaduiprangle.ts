// src/features/angle-prompt-mxcaduiprangle.ts — 功能模块：角度输入：MxCADUiPrAngle + go() 返回角度（度）+ value() 读值，用前 * Math.PI/180 转弧度
// 知识点 id: angle-prompt-mxcaduiprangle（agent 训练语料）｜ 生成: 2026-12-22T07:17:19.622Z｜ generatedBy: template
import { MxCADUiPrAngle, MxCpp, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAnglePromptMxcaduiprangle() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 角度输入（坑：go() 返回角度 | null；角度单位是度）
  const getAngle = new MxCADUiPrAngle();
  getAngle.setMessage("输入角度");
  const val = await getAngle.go(); // 坑：返回 number | null（度）
  if (!val) { MxFun.acutPrintf("已放弃"); return; }
  const angleDeg = getAngle.value(); // 度

  // ② 度数→弧度（坑：MxCAD 角度 API 返回度，旋转/方向 API 要弧度 * Math.PI/180）
  const rad = angleDeg * Math.PI / 180;
  const end = new McGePoint3d(Math.cos(rad) * 100, Math.sin(rad) * 100, 0);
  mxcad.drawEntity(new McDbLine(new McGePoint3d(0, 0, 0), end)); // 按角度画线
  mxcad.updateDisplay();
  MxFun.acutPrintf(`角度 = ${angleDeg}°`);
}

export function setupAnglePromptMxcaduiprangle(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "角度输入：MxCADUiPr";
  btn.onclick = () => {
    runAnglePromptMxcaduiprangle().catch((e) => console.error("[angle-prompt-mxcaduiprangle]", e));
  };
  toolbar.appendChild(btn);
}