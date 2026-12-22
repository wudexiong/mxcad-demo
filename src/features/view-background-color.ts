// src/features/view-background-color.ts — 功能模块：视图背景色：getViewColor 读 + setViewBackgroundColor(r,g,b) 设 + callEvent 广播
// 知识点 id: view-background-color（agent 训练语料）｜ 生成: 2026-12-22T06:18:39.217Z｜ generatedBy: template
import { MxCpp, McCmColor } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runViewBackgroundColor() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 读当前视图背景色（坑：返回颜色值 number，不是 {r,g,b} 对象）
  const viewColor = mxcad.mxdraw.getViewColor();

  // ② 设置背景色：setViewBackgroundColor(r, g, b)（r/g/b 0-255 数字）
  mxcad.setViewBackgroundColor(40, 44, 52);        // 深色背景
  mxcad.updateDisplay();

  // ③ 广播背景色变化事件（MxFun.callEvent → 订阅方刷新 UI，如色板/预览）
  MxFun.callEvent("updateBackgroundColor", new McCmColor(40, 44, 52));
  console.log("viewColor", viewColor);
}

export function setupViewBackgroundColor(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "视图背景色：getViewC";
  btn.onclick = () => {
    runViewBackgroundColor().catch((e) => console.error("[view-background-color]", e));
  };
  toolbar.appendChild(btn);
}