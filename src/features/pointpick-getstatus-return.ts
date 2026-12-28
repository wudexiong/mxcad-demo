// src/features/pointpick-getstatus-return.ts — 功能模块：拾取点退出状态：MxCADUiPrPoint.getStatus() 返回 kCancel/kNone/kOk/kKeyWord
// 知识点 id: pointpick-getstatus-return（agent 训练语料）｜ 生成: 2026-12-28T04:32:13.207Z｜ generatedBy: template
import { MxCpp, MxCADUiPrPoint } from "mxcad";
import { MrxDbgUiPrBaseReturn } from "mxdraw";   // 坑：枚举从 mxdraw 导入（非 mxcad）

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPointpickGetstatusReturn() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 交互拾取点（坑：go() 后勿只判 null——getStatus() 给出 kCancel/kNone/kOk/kKeyWord 精确原因）
  //    真实：_DrawDiametricDimension.ts:13-21 getEnt.getStatus() === MrxDbgUiPrBaseReturn.kCancel/kNone
  const getPoint = new MxCADUiPrPoint();
  getPoint.setMessage("\n指定点(ESC 取消):");
  const pt = await getPoint.go();

  // ② 退出状态分类（坑：getStatus() 返回 MrxDbgUiPrBaseReturn——kCancel=-2/kNone=-1/kOk=0/kKeyWord=1）
  const st = getPoint.getStatus();
  if (st === MrxDbgUiPrBaseReturn.kCancel) { console.log("取消(ESC)"); return; }
  if (st === MrxDbgUiPrBaseReturn.kNone) { console.log("无输入"); return; }
  console.log("拾取点:", pt, "| status:", st);
}

export function setupPointpickGetstatusReturn(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "拾取点退出状态：MxCADU";
  btn.onclick = () => {
    runPointpickGetstatusReturn().catch((e) => console.error("[pointpick-getstatus-return]", e));
  };
  toolbar.appendChild(btn);
}