// src/features/layer-table-sync-status.ts — 功能模块：图层表同步与刷新：updateLayerDisplayStatus 必须先于 updateDisplay
// 知识点 id: layer-table-sync-status（agent 训练语料）｜ 生成: 2026-12-22T03:39:11.214Z｜ generatedBy: template
import { MxCpp, McDbLayerTableRecord, McDbLine, McGePoint3d, McCmColor } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLayerTableSyncStatus() {

  // —— 新增图层 + 在该层画线 + 刷新（updateLayerDisplayStatus 先于 updateDisplay）——
  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();
  const layerTable = db.getLayerTable();

  // ① 新增图层：McDbLayerTableRecord → layerTable.add（返回图层 id）
  const record = new McDbLayerTableRecord();
  record.name = "AI_DEMO_RED";
  record.color = new McCmColor(255, 0, 0);          // 图层颜色（RGB 真彩）
  const lt = db.getLinetypeTable().get("Continuous"); // 默认线型（可选，缺省即 Continuous）
  if (lt) record.linetypeObjectId = lt;
  const layerId = layerTable.add(record);

  // ② 在该图层画线：未入库实体赋层只认 layerId（不是 layer 名）
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(300, 0, 0));
  line.layerId = layerId;
  mxcad.drawEntity(line);

  // ③ 刷新：updateLayerDisplayStatus 必须先于 updateDisplay（否则图层状态不重绘）
  mxcad.updateLayerDisplayStatus();
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupLayerTableSyncStatus(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "图层表同步与刷新：updat";
  btn.onclick = () => {
    runLayerTableSyncStatus().catch((e) => console.error("[layer-table-sync-status]", e));
  };
  toolbar.appendChild(btn);
}