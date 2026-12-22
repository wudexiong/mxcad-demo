// src/features/hatch-loop-extract.ts — 功能模块：填充边界循环提取：numLoops + getLoopAt(i) 取 vertices/bulges + appendLoop 建填充
// 知识点 id: hatch-loop-extract（agent 训练语料）｜ 生成: 2026-12-22T08:10:04.441Z｜ generatedBy: template
import { McDbHatch, McGePoint3d, McGePoint3dArray, McDbPolyline, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runHatchLoopExtract() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建填充（appendLoop 接受 McGePoint3dArray）
  const hatch = new McDbHatch();
  const loop = new McGePoint3dArray([
    new McGePoint3d(0, 0, 0), new McGePoint3d(30, 0, 0),
    new McGePoint3d(30, 20, 0), new McGePoint3d(0, 20, 0)
  ]);
  hatch.appendLoop(loop); // 边界循环
  hatch.setPattern(0, "SOLID"); // 实心填充
  mxcad.drawEntity(hatch);

  // ② 循环数
  const n = hatch.numLoops; // 1

  // ③ 提取循环边界（返回 {ret, lootype, vertices, bulges}）
  const info = hatch.getLoopAt(0); // 坑：直接字段 vertices/bulges（非 {val, ret}）
  const { vertices, bulges } = info;
  MxFun.acutPrintf(`循环 ${n}，顶点 ${vertices.length}，lootype ${info.lootype}`);

  // ④ 重建多段线（vertices + bulges → addVertexAt）
  const pl = new McDbPolyline();
  pl.isClosed = true;
  vertices.forEach((pt, i) => pl.addVertexAt(pt, bulges[i])); // bulges 与 vertices 等长
  mxcad.drawEntity(pl);

  // ⑤ 面积（闭合多段线 getArea）
  const area = pl.getArea().val;
  mxcad.updateDisplay();
  MxFun.acutPrintf(`重建边界面积 ${area.toFixed(2)}`);
}

export function setupHatchLoopExtract(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "填充边界循环提取：numLo";
  btn.onclick = () => {
    runHatchLoopExtract().catch((e) => console.error("[hatch-loop-extract]", e));
  };
  toolbar.appendChild(btn);
}