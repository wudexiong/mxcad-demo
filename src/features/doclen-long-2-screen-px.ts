// src/features/doclen-long-2-screen-px.ts — 功能模块：文档长度转屏幕像素：MxFun.docCoordLong2Screen(len) CAD 单位换算 px
// 知识点 id: doclen-long-2-screen-px（agent 训练语料）｜ 生成: 2026-12-28T04:42:09.510Z｜ generatedBy: template
import { MxCpp } from "mxcad";
import { MxFun } from "mxdraw";   // 坑：MxFun 从 mxdraw 导入（非 mxcad）

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDoclenLong2ScreenPx() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① CAD 文档长度→屏幕像素（坑：docCoordLong2Screen(len) 长度换算——len CAD 单位→px；结果依赖当前视图缩放）
  //    真实：drawTable.ts:186 MxFun.docCoordLong2Screen(dTextHeight) + "px"（文字宽度计算）
  const cadHeight = 100;
  const pxHeight = MxFun.docCoordLong2Screen(cadHeight);
  console.log("CAD 长度", cadHeight, "→ 屏幕像素", pxHeight, "px");
}

export function setupDoclenLong2ScreenPx(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文档长度转屏幕像素：MxFu";
  btn.onclick = () => {
    runDoclenLong2ScreenPx().catch((e) => console.error("[doclen-long-2-screen-px]", e));
  };
  toolbar.appendChild(btn);
}