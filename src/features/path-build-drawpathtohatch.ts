// src/features/path-build-drawpathtohatch.ts — 功能模块：路径填充：mxcad.pathMoveTo/pathLineToEx/pathLineTo 建路径 + drawPathToHatch 生成填充
// 知识点 id: path-build-drawpathtohatch（agent 训练语料）｜ 生成: 2026-12-31T02:08:39.155Z｜ generatedBy: template
import { MxCpp, MxCADUiPrEntity, McDbPolyline } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPathBuildDrawpathtohatch() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 拾取闭合多段线（坑：go() 返回 McObjectId|null——取消 null；instanceof McDbPolyline 校验）
  const getEnt = new MxCADUiPrEntity();
  getEnt.setMessage("\n拾取闭合多段线:");
  const entId = await getEnt.go();
  if (!entId) return;
  const pl = entId.getMcDbEntity();
  if (!(pl instanceof McDbPolyline)) { console.log("非多段线"); return; }

  // ② 多段线 → 路径填充（真实：measuringArea.ts:13-31）
  const num = pl.numVerts();
  if (num < 3) return;
  const start = pl.getPointAt(0).val;
  const end = pl.getPointAt(num - 1).val;
  if (!pl.isClosed && !start.isEqualTo(end)) return;

  // 起点（坑：pathMoveTo 是 void，勿判返回值）
  mxcad.pathMoveTo(start.x, start.y);
  for (let index = 0; index < num; index++) {
    const point = pl.getPointAt(index).val;
    const bulge = pl.getBulgeAt(index);           // 坑：getBulgeAt 直接返回 number
    const { val1, val2 } = pl.getWidthsAt(index); // 坑：getPointAt/getWidthsAt 返回 {val|val1,val2,ret} 取字段
    mxcad.pathLineToEx(point.x, point.y, val1, val2, bulge); // 坑：5 参（坐标+起终宽+凸度）
  }
  mxcad.pathLineTo(end.x, end.y); // 闭合

  // ③ 生成填充（坑：drawPathToHatch 返回 McObjectId；getMcDbEntity() 取实体）
  const fillId = mxcad.drawPathToHatch();
  const hatch = fillId.getMcDbEntity();
  console.log("路径填充已创建:", hatch ? hatch.objectName : "null");
  mxcad.updateDisplay();
}

export function setupPathBuildDrawpathtohatch(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "路径填充：mxcad.pat";
  btn.onclick = () => {
    runPathBuildDrawpathtohatch().catch((e) => console.error("[path-build-drawpathtohatch]", e));
  };
  toolbar.appendChild(btn);
}