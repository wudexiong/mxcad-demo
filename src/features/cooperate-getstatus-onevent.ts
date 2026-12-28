// src/features/cooperate-getstatus-onevent.ts — 功能模块：协同编辑：mxcad.getCooperate() 协作实例 + getStatus() 状态 + onEvent() 监听
// 知识点 id: cooperate-getstatus-onevent（agent 训练语料）｜ 生成: 2026-12-28T04:47:06.089Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCooperateGetstatusOnevent() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 获取协作实例（坑：getCooperate() 返回 MxCooperate——协同编辑服务器；勿判真值）
  //    真实：CreateMxCAD.ts:312 mxcad.getCooperate().init({server_addres: getCooperateServer()})
  const cooperate = mxcad.getCooperate();
  console.log("协作实例:", !!cooperate);

  // ② 协作状态（坑：getStatus() 返回 number——0=未加入/状态码；勿判真值）
  console.log("协作状态:", cooperate?.getStatus?.());

  // ③ 监听协作事件（坑：onEvent(cb) 收 {eventName, iRet}——joinWork 完成/网络断开；勿重复注册）
  cooperate?.onEvent?.((eventName: string, iRet: number) => {
    console.log("协作事件:", eventName, "| iRet:", iRet);
  });
  console.log("已注册协作事件监听");
}

export function setupCooperateGetstatusOnevent(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "协同编辑：mxcad.get";
  btn.onclick = () => {
    runCooperateGetstatusOnevent().catch((e) => console.error("[cooperate-getstatus-onevent]", e));
  };
  toolbar.appendChild(btn);
}