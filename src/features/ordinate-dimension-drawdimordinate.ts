// src/features/ordinate-dimension-drawdimordinate.ts — 功能模块：坐标标注：mxcad.drawDimOrdinate(x,y,endX,endY,isUseXAxis) 沿 X/Y 轴绘制
// 知识点 id: ordinate-dimension-drawdimordinate（agent 训练语料）｜ 生成: 2026-12-31T02:03:50.805Z｜ generatedBy: template
import { MxCpp, MxCADUiPrPoint } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runOrdinateDimensionDrawdimordinate() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 拾取定义点（坑：go() 返回 McGePoint3d|null——取消 null）
  const getPt = new MxCADUiPrPoint();
  getPt.setMessage("\n拾取坐标标注定义点:");
  const pt = await getPt.go();
  if (!pt) return;

  // ② 拾取引线终点（坑：go() 返回 McGePoint3d|null）
  const getEnd = new MxCADUiPrPoint();
  getEnd.setMessage("\n拾取引线终点:");
  const end = await getEnd.go();
  if (!end) return;

  // ③ 绘制坐标标注（真实：_QDim.ts:396 mxcad.drawDimOrdinate(e.pt.x, e.pt.y, e.end.x, e.end.y, e.isXAxis)）
  //    坑：5 参（4 坐标 number + isUseXAxis boolean），isUseXAxis=true 沿 X 轴（量 Y 值）；返回 McObjectId 非 void
  const dimId = mxcad.drawDimOrdinate(pt.x, pt.y, end.x, end.y, true);
  console.log("坐标标注已创建:", dimId);

  // ④ 刷新（真实：_QDim.ts:401 mxcad.updateDisplay()）
  mxcad.updateDisplay();
}

export function setupOrdinateDimensionDrawdimordinate(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "坐标标注：mxcad.dra";
  btn.onclick = () => {
    runOrdinateDimensionDrawdimordinate().catch((e) => console.error("[ordinate-dimension-drawdimordinate]", e));
  };
  toolbar.appendChild(btn);
}