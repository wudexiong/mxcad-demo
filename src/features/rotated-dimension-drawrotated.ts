// src/features/rotated-dimension-drawrotated.ts — 功能模块：旋转标注：drawDimRotated（第 7 参数=尺寸线角度）+ textPosition 后必须 useSetTextPosition() 应用 + trueColor 真彩 + H/V 约束
// 知识点 id: rotated-dimension-drawrotated（agent 训练语料）｜ 生成: 2026-12-22T05:11:25.509Z｜ generatedBy: template
import { MxCpp, McDbLine, McGePoint3d, McCmColor } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runRotatedDimensionDrawrotated() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一条线作为被标注对象
  const line = new McDbLine();
  line.startPoint = new McGePoint3d(0, 0, 0);
  line.endPoint = new McGePoint3d(200, 0, 0);
  mxcad.drawEntity(line);

  const dimStyle = mxcad.database.getCurrentlyDimStyleId();

  // ② 旋转标注：drawDimRotated 带第 7 个参数（尺寸线角度，弧度）→ 返回 McObjectId
  const id = mxcad.drawDimRotated(0, 0, 200, 0, 100, 60, Math.PI / 4);   // (x1,y1, x2,y2, 尺寸线X,尺寸线Y, 角度)

  // ③ 取实体 → 文字位置（坑：设 textPosition 后必须 useSetTextPosition 应用）+ 覆盖 + 真彩
  const dim = id.getMcDbDimension();
  if (dim) {
    dim.dimensionStyle = dimStyle;                 // 当前标注样式
    dim.textPosition = new McGePoint3d(100, 60, 0);
    dim.useSetTextPosition();                      // 坑：旋转标注要显式应用 textPosition（对齐标注不用）
    dim.dimensionText = "200";                     // 覆盖默认测量文字
    dim.textRotation = 0;                          // 文字旋转（弧度）
    dim.trueColor = new McCmColor(0, 255, 0);      // 标注真彩（绿，RGB）
  }

  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupRotatedDimensionDrawrotated(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "旋转标注：drawDimRo";
  btn.onclick = () => {
    runRotatedDimensionDrawrotated().catch((e) => console.error("[rotated-dimension-drawrotated]", e));
  };
  toolbar.appendChild(btn);
}