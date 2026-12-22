// src/features/keyword-prompt-mxcaduiprkeyword.ts — 功能模块：关键字提示器：MxCADUiPrKeyWord + setKeyWords([是(Y)/否(N)]) + go() 返回选中关键字（null=放弃）
// 知识点 id: keyword-prompt-mxcaduiprkeyword（agent 训练语料）｜ 生成: 2026-12-22T06:56:37.262Z｜ generatedBy: template
import { MxCADUiPrKeyWord, MxCpp, McDbCircle, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runKeywordPromptMxcaduiprkeyword() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 关键字提示器（坑：go() 返回选中关键字字符串，null=放弃/取消）
  const getKey = new MxCADUiPrKeyWord();
  getKey.setMessage("画线还是画圆?");
  getKey.setKeyWords("[画线(L)/画圆(C)]");
  const key = await getKey.go();
  if (!key) { MxFun.acutPrintf("已放弃"); return; }

  // ② 按关键字分发（坑：关键字大小写不敏感，统一 toLocaleUpperCase 比较）
  const upper = key.toLocaleUpperCase();
  if (upper === "L") {
    mxcad.drawEntity(new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 50, 0)));
  } else if (upper === "C") {
    const circle = new McDbCircle();
    circle.center = new McGePoint3d(50, 25, 0);
    circle.radius = 30;
    mxcad.drawEntity(circle);
  }
  mxcad.updateDisplay();
  MxFun.acutPrintf(`已执行关键字: ${key}`);
}

export function setupKeywordPromptMxcaduiprkeyword(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "关键字提示器：MxCADUi";
  btn.onclick = () => {
    runKeywordPromptMxcaduiprkeyword().catch((e) => console.error("[keyword-prompt-mxcaduiprkeyword]", e));
  };
  toolbar.appendChild(btn);
}