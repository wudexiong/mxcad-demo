// src/features/updatecanvas-size-sync.ts — 功能模块：更新画布尺寸：mxdraw.updateCanvasSize() 同步画布与容器 + getViewWidth 确认
// 知识点 id: updatecanvas-size-sync（agent 训练语料）｜ 生成: 2026-12-28T04:37:50.227Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runUpdatecanvasSizeSync() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 更新画布尺寸（坑：updateCanvasSize() 同步 void——容器尺寸变化/预览渲染后调用）
  //    真实：getPreviewImg.ts:191 mxcad.mxdraw.updateCanvasSize()
  mxcad.mxdraw.updateCanvasSize();

  // ② 读回确认（坑：getViewWidth()/getViewHeight() 像素——更新后读回确认，勿判真值）
  console.log("画布已更新 | 视图像素:", mxcad.mxdraw.getViewWidth(), "x", mxcad.mxdraw.getViewHeight());
}

export function setupUpdatecanvasSizeSync(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "更新画布尺寸：mxdraw.";
  btn.onclick = () => {
    runUpdatecanvasSizeSync().catch((e) => console.error("[updatecanvas-size-sync]", e));
  };
  toolbar.appendChild(btn);
}