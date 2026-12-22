// src/features/watermark-dom-overlay.ts — 功能模块：水印：DOM 覆盖层叠在 mxdraw 画布上（非 CAD 实体）+ ResizeObserver 自适应重排
// 知识点 id: watermark-dom-overlay（agent 训练语料）｜ 生成: 2026-12-22T05:53:49.555Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runWatermarkDomOverlay() {

  const mxcad = MxCpp.getCurrentMxCAD();
  // ① 取画布（水印叠在画布容器上，非 CAD 实体）
  const canvas = mxcad.mxdraw.getCanvas() as HTMLCanvasElement;
  const container = canvas.parentElement as HTMLElement;   // 画布容器（水印挂这里）

  // ② 计算水印尺寸/行列数（容器尺寸自适应）
  const pageW = Math.max(container.scrollWidth, container.clientWidth);
  const pageH = Math.max(container.scrollHeight, container.clientHeight);
  const txt = "MxCAD 水印", angle = 15, alpha = 0.4;
  const cellW = 120, cellH = 40;                          // 单个水印单元格宽/高
  const spaceX = 80, spaceY = 80;                         // 间隔
  const cols = Math.ceil(pageW / (spaceX + cellW));       // 列数自适应
  const rows = Math.ceil(pageH / (spaceY + cellH));       // 行数自适应

  // ③ 平铺水印 div（DOM 覆盖层，不是 CAD 实体）
  const frag = document.createDocumentFragment();
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const div = document.createElement("div");
      div.className = "mx_mask_div";                      // 类名 = 清理选择器
      div.textContent = txt;
      div.style.position = "absolute";
      div.style.left = 20 + (cellW + spaceX) * j + "px";
      div.style.top = 20 + (cellH + spaceY) * i + "px";
      div.style.transform = "rotate(-" + angle + "deg)";  // 倾斜显示
      div.style.opacity = String(alpha);                  // 透明度
      div.style.pointerEvents = "none";                   // 坑：不挡画布点击
      div.style.zIndex = "1050";                          // 盖在画布上
      frag.appendChild(div);
    }
  }
  container.appendChild(frag);
  mxcad.updateDisplay();

  // ④ 清理（返回 cancel：清 .mx_mask_div + 断 ResizeObserver 监听）
  // const cancel = () => { document.querySelectorAll(".mx_mask_div").forEach(d => d.remove()); };
}

export function setupWatermarkDomOverlay(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "水印：DOM 覆盖层叠在 m";
  btn.onclick = () => {
    runWatermarkDomOverlay().catch((e) => console.error("[watermark-dom-overlay]", e));
  };
  toolbar.appendChild(btn);
}