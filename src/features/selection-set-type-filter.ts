// src/features/selection-set-type-filter.ts — 功能模块：选择集类型过滤：crossingSelect(角点, MxCADResbuf([DxfCode.kEntityType, 类型串])) + count()
// 知识点 id: selection-set-type-filter（agent 训练语料）｜ 生成: 2026-12-25T02:25:14.612Z｜ generatedBy: template
import { DxfCode, McDbCircle, McDbLine, McDbPolyline, McDbText, McGePoint3d, MxCADResbuf, MxCADSelectionSet, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runSelectionSetTypeFilter() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画几个实体（类型多样，用于演示过滤）
  mxcad.drawEntity(new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(50, 0, 0)));
  mxcad.drawEntity(new McDbCircle(10, 10, 0, 5));
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(20, 20, 0));
  pl.addVertexAt(new McGePoint3d(30, 20, 0));
  pl.addVertexAt(new McGePoint3d(30, 30, 0));
  mxcad.drawEntity(pl);
  const text = new McDbText();  // TEXT 不在过滤器里
  text.textString = "MxCAD";
  text.position = new McGePoint3d(40, 40, 0);
  mxcad.drawEntity(text);

  // ② 类型过滤器（坑：DxfCode.kEntityType + 逗号分隔类型串）
  const filter = new MxCADResbuf([DxfCode.kEntityType, "LINE,ARC,CIRCLE,LWPOLYLINE"]);

  // ③ 按类型+交叉窗口选择（坑：返回状态码，非个数）
  const ss = new MxCADSelectionSet();
  const status = ss.crossingSelect(0, 0, 60, 60, filter);  // 窗口盖住所有实体
  if (ss.isNull()) return;   // 坑：isNull() 判空

  // ④ 取结果（坑：count() 是个数，getIds() 是 id 数组）
  console.log("状态码:", status, "| 个数:", ss.count());   // 只算 LINE/ARC/CIRCLE/LWPOLYLINE，不算 TEXT
  const ids = ss.getIds();
  ids.forEach((id) => {
    const ent = id.getMcDbEntity();
    if (ent) console.log(ent.objectName);
  });

  mxcad.updateDisplay();
}

export function setupSelectionSetTypeFilter(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "选择集类型过滤：crossi";
  btn.onclick = () => {
    runSelectionSetTypeFilter().catch((e) => console.error("[selection-set-type-filter]", e));
  };
  toolbar.appendChild(btn);
}