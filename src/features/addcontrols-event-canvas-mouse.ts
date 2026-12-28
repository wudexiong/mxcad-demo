// src/features/addcontrols-event-canvas-mouse.ts — 功能模块：画布鼠标事件：mxdraw.addControlsEvent(type, cb, isFront?) 注册 mousedown/mousemove/mouseup
// 知识点 id: addcontrols-event-canvas-mouse（agent 训练语料）｜ 生成: 2026-12-28T04:25:36.744Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAddcontrolsEventCanvasMouse() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 注册画布鼠标事件（坑：addControlsEvent(type, call, isFront?)——CAD 控件输入事件；回调返回 0/1 消费标记）
  //    真实：MtextEditController.ts:293-314 mx.addControlsEvent("mousedown"/"mousemove"/"mouseup", cb, true)
  const onDown = (event: any) => {
    console.log("mousedown:", event?.clientX, event?.clientY);
    return 0;   // 0=未消费，放行默认
  };
  const onMove = (event: any) => { return 0; };
  const onUp = (event: any) => { console.log("mouseup"); return 0; };

  // ② 注册（坑：isFront 可选第三参（true 前置）；无 remove 配对——一次性注册）
  //    真实：tableEditor.ts:123-129 this.mxcad.mxdraw.addControlsEvent("mousedown", this.handleMouseDown.bind(this), true)
  mxcad.mxdraw.addControlsEvent("mousedown", onDown, true);
  mxcad.mxdraw.addControlsEvent("mousemove", onMove, true);
  mxcad.mxdraw.addControlsEvent("mouseup", onUp, true);
  console.log("已注册画布鼠标事件");
}

export function setupAddcontrolsEventCanvasMouse(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "画布鼠标事件：mxdraw.";
  btn.onclick = () => {
    runAddcontrolsEventCanvasMouse().catch((e) => console.error("[addcontrols-event-canvas-mouse]", e));
  };
  toolbar.appendChild(btn);
}