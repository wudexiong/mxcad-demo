// src/features/pointpick-disable-all-trace.ts — 功能模块：拾取点禁用所有追踪：MxCADUiPrPoint.disableAllTrace(isDisable?) + go() 拾取
// 知识点 id: pointpick-disable-all-trace（agent 训练语料）｜ 生成: 2026-12-28T03:55:05.380Z｜ generatedBy: template
import { MxCpp, MxCADUiPrPoint } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPointpickDisableAllTrace() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 拾取点（坑：disableAllTrace(isDisable?) 禁用所有追踪——isDisable 可选默认 true；go() 前调用）
  //    真实：usePrint.ts:260 getPoint.disableAllTrace()；Plot.ts:96/151、list.ts:187、_MEASUREGEOM.ts:35 同
  const getPoint = new MxCADUiPrPoint();
  getPoint.setMessage("\n指定点:");
  getPoint.disableAllTrace(true);   // 禁用所有正交/极轴追踪（与 setDisableOrthoTrace 单关互补）

  // ② 拾取（坑：go() 返回 McGePoint3d|null（null=取消）；拾取后 disableAllTrace(false) 恢复）
  const pt = await getPoint.go();
  if (pt) {
    console.log("拾取点:", pt);
    getPoint.disableAllTrace(false);   // 恢复追踪
  }
}

export function setupPointpickDisableAllTrace(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "拾取点禁用所有追踪：MxCA";
  btn.onclick = () => {
    runPointpickDisableAllTrace().catch((e) => console.error("[pointpick-disable-all-trace]", e));
  };
  toolbar.appendChild(btn);
}