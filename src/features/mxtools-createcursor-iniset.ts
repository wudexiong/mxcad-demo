// src/features/mxtools-createcursor-iniset.ts — 功能模块：CAD 光标：MxTools.createCursor(尺寸,拾取框,颜色) 生成 Rect/Cross/Normal/Pan 光标集 + MxFun.setIniset 同步拾取框
// 知识点 id: mxtools-createcursor-iniset（agent 训练语料）｜ 生成: 2026-12-28T02:23:33.246Z｜ generatedBy: template
import { MxCpp, MxTools } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxtoolsCreatecursorIniset() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 光标集（坑：createCursor(光标尺寸=128, 拾取框尺寸=10, 颜色="#ffffff") → {Rect,Cross,Normal,Pan} CSS 光标字符串）
  //    真实：useCursorStyle.ts:41 const getCursorStyles = () =>
  //          MxTools.createCursor(cursorSize.value, targetFrameSize.value, cursorColor.value)
  const cursors: Record<string, string> = MxTools.createCursor(128, 16, "#ffffff");
  console.log("光标类型键:", Object.keys(cursors), "| Pan:", cursors["Pan"]); // ["Rect","Cross","Normal","Pan"] | grabbing

  // ② 应用光标到 CAD canvas（坑：canvas.style.cursor = cursors[type]；每项是 url(data:...) 热点, auto 的 CSS cursor 串）
  const canvas = mxcad.mxdraw.getCanvas();
  if (canvas) canvas.style.cursor = cursors["Normal"] ?? cursors["Cross"];

  // ③ 同步拾取框/夹点尺寸（坑：setIniset({inputRectWidth}) 像素；与 createCursor 第 2 参数一致——全局设置）
  //    真实：useCursorStyle.ts:60 updateCursorStyles = () => { MxFun.setIniset({inputRectWidth: targetFrameSize.value}); ... }
  MxFun.setIniset({ inputRectWidth: 16 });

  // ④ 监听视图背景色变化重绘（坑：MxFun.on(eventName, cb) 全局事件通道——注册一次，勿重复注册）
  //    真实：useCursorStyle.ts:68 MxFun.on("updateBackgroundColor", (_color: McCmColor) => { mxcad.updateDisplay() })
  MxFun.on("updateBackgroundColor", () => { mxcad.updateDisplay(); });
}

export function setupMxtoolsCreatecursorIniset(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "CAD 光标：MxTools";
  btn.onclick = () => {
    runMxtoolsCreatecursorIniset().catch((e) => console.error("[mxtools-createcursor-iniset]", e));
  };
  toolbar.appendChild(btn);
}