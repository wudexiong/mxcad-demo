// src/features/aligned-dimension-drawdim.ts — 功能模块：对齐标注：mxcad.drawDimAligned（一键落标注）+ id.getMcDbDimension() 取实体 + dimensionText/textPosition 覆盖 + 标注样式
// 知识点 id: aligned-dimension-drawdim（agent 训练语料）｜ 生成: 2026-12-22T05:06:04.646Z｜ generatedBy: template
import { MxCpp, McDbLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAlignedDimensionDrawdim() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一条线作为被标注对象（标注可独立存在，这里给出测量上下文）
  const line = new McDbLine();
  line.startPoint = new McGePoint3d(0, 0, 0);
  line.endPoint = new McGePoint3d(200, 0, 0);
  mxcad.drawEntity(line);

  // ② 当前标注样式（标注样式是 McObjectId，需在实体上赋 dimensionStyle）
  const dimStyle = mxcad.database.getCurrentlyDimStyleId();

  // ③ 一键落对齐标注（尺寸界线原点 pt1/pt2 + 文本位置 pos）→ 返回 McObjectId
  const id = mxcad.drawDimAligned(0, 0, 200, 0, 100, 60);   // (x1,y1, x2,y2, 文本X,文本Y)

  // ④ 取实体 → 覆盖文字/位置/旋转/样式（坑：这些要在 drawDimAligned 之后设）
  const dim = id.getMcDbDimension();
  if (dim) {
    dim.dimensionStyle = dimStyle;                 // 赋当前标注样式
    dim.textPosition = new McGePoint3d(100, 60, 0); // 文本位置（坑：drawDimAligned 的文本点）
    dim.dimensionText = "200";                     // 覆盖默认测量文字
    dim.textRotation = 0;                          // 文本旋转（弧度）
  }

  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupAlignedDimensionDrawdim(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "对齐标注：mxcad.dra";
  btn.onclick = () => {
    runAlignedDimensionDrawdim().catch((e) => console.error("[aligned-dimension-drawdim]", e));
  };
  toolbar.appendChild(btn);
}