// src/features/mxfun-uidata-getuidata-coordtip.ts — 功能模块：UI 数据：MxFun.getUIData() 读 MxVueInterface + listenForCoordTip 光标坐标 + mountUpdateCursorFun
// 知识点 id: mxfun-uidata-getuidata-coordtip（agent 训练语料）｜ 生成: 2026-12-25T07:40:17.646Z｜ generatedBy: template
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxfunUidataGetuidataCoordtip() {

  // ① 读 UI 数据（坑：getUIData() 返回 MxVueInterface 单一实例——全局 UI 状态）
  const uiData = MxFun.getUIData();
  console.log("UI 数据存在:", !!uiData);

  // ② 读动态输入数据（坑：getDynamicInput() 读动态输入（标注/尺寸时的数值输入框状态））
  const dynInput = uiData.getDynamicInput();
  console.log("动态输入:", !!dynInput);

  // ③ 读右键菜单类型（坑：getRightMenuType(isShift)——区分右键/Shift+右键菜单形态）
  const rightMenuType = uiData.getRightMenuType(false);
  console.log("右键菜单类型:", rightMenuType);

  // ④ 读光标类型（坑：getCursorType() 返回当前光标类型字符串）
  console.log("光标类型:", uiData.getCursorType());

  // ⑤ 挂载光标更新回调（坑：mountUpdateCursorFun(fn)——光标变化时回调）
  uiData.mountUpdateCursorFun((cursorType: string) => {
    console.log("光标更新:", cursorType);
  });

  // ⑥ 监听指针坐标（坑：listenForCoordTip(cb)——状态栏实时坐标；coordTip 是已格式化字符串）
  MxFun.listenForCoordTip((coordTip: string) => {
    console.log("指针坐标:", coordTip);
  });
}

export function setupMxfunUidataGetuidataCoordtip(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "UI 数据：MxFun.ge";
  btn.onclick = () => {
    runMxfunUidataGetuidataCoordtip().catch((e) => console.error("[mxfun-uidata-getuidata-coordtip]", e));
  };
  toolbar.appendChild(btn);
}