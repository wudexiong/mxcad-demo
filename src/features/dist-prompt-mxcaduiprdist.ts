// src/features/dist-prompt-mxcaduiprdist.ts — 功能模块：距离输入：MxCADUiPrDist + setBasePt/setUseBasePt（基点动态跟随）+ go() 返回距离 + value() 读值
// 知识点 id: dist-prompt-mxcaduiprdist（agent 训练语料）｜ 生成: 2026-12-22T07:13:38.032Z｜ generatedBy: template
import { MxCADUiPrDist, MxCpp, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDistPromptMxcaduiprdist() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 距离输入（坑：go() 返回 distance | null；基点用 setBasePt 设置）
  const getDist = new MxCADUiPrDist();
  getDist.setMessage("输入距离");
  getDist.setBasePt(new McGePoint3d(0, 0, 0)); // 动态拖动基点
  getDist.setUseBasePt(true); // 启用基点动态跟随/动态绘制（默认 false）
  const val = await getDist.go(); // 坑：返回 number | null（null=放弃）
  if (!val) { MxFun.acutPrintf("已放弃"); return; }
  const dist = getDist.value(); // 坑：value() 读距离值
  MxFun.acutPrintf(`距离 = ${dist}`);
}

export function setupDistPromptMxcaduiprdist(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "距离输入：MxCADUiPr";
  btn.onclick = () => {
    runDistPromptMxcaduiprdist().catch((e) => console.error("[dist-prompt-mxcaduiprdist]", e));
  };
  toolbar.appendChild(btn);
}