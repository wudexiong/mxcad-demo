// src/features/raf-chunked-draw.ts — 功能模块：rAF 分片批量绘制（万级实体不卡主线程）
// 知识点 id: raf-chunked-draw（agent 训练语料）｜ 生成: 2026-12-21T09:27:21.701Z｜ generatedBy: template
import { MxCpp, McDbLine, McCmColor } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runRafChunkedDraw() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 内存构建（构建阶段不碰画布）
  const entities: McDbLine[] = [];
  for (let i = 0; i < 50000; i++) {
    const line = new McDbLine(x1, y1, 0, x2, y2, 0);
    line.trueColor = new McCmColor(r, g, b);
    entities.push(line);
  }

  // ② rAF 分片落图（每帧 N 个）
  const batchSize = 500;
  let index = 0;
  function drawChunk() {
    const end = Math.min(index + batchSize, entities.length);
    for (let i = index; i < end; i++) {
      mxcad.drawEntity(entities[i]);
    }
    index = end;
    if (index < entities.length) {
      requestAnimationFrame(drawChunk);      // 未完 → 续帧
    } else {
      mxcad.zoomAll();                       // 全部落完 → 视区收尾
      mxcad.zoomScale(0.8);
    }
    mxcad.updateDisplay();                   // 每帧刷一次（完成帧也刷）
  }
  requestAnimationFrame(drawChunk);
}

export function setupRafChunkedDraw(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "rAF 分片批量绘制（万级实";
  btn.onclick = () => {
    runRafChunkedDraw().catch((e) => console.error("[raf-chunked-draw]", e));
  };
  toolbar.appendChild(btn);
}