// src/features/layer-linetype-table-access.ts — 功能模块：图层/线型表访问：getLayerTable().get/add + getLinetypeTable().get → linetypeObjectId
// 知识点 id: layer-linetype-table-access（agent 训练语料）｜ 生成: 2026-12-22T09:26:06.600Z｜ generatedBy: template
import { MxCpp, McDbLayerTableRecord, McObjectId } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLayerLinetypeTableAccess() {

  const db = MxCpp.getCurrentMxCAD().getDatabase();

  // ① 取图层表
  const layerTable = db.getLayerTable();

  // ② 按名查（坑：返回 McObjectId，用 getMcDbLayerTableRecord 取记录）
  const existing = layerTable.get("WALL"); // 找不到返回空 id
  if (existing.getValueFromCpp() !== 0) {
    const rec = existing.getMcDbLayerTableRecord();
    console.log(rec!.name, rec!.isOff, rec!.linetypeObjectId.getValueFromCpp());
  }

  // ③ 新建图层（坑：add(new McDbLayerTableRecord)，不是 drawEntity）
  if (!layerTable.has("MY_LAYER")) {
    const layerRec = new McDbLayerTableRecord();
    layerRec.name = "MY_LAYER";
    layerRec.isOff = false;
    layerRec.isLocked = false;
    layerRec.isFrozen = false;
    layerRec.isPlottable = true;
    layerRec.lineWeight = 0;
    // 坑：linetypeObjectId 是 McObjectId（线型表按名取）
    layerRec.linetypeObjectId = db.getLinetypeTable().get("DASHED");
    const layerId = layerTable.add(layerRec); // McObjectId
    console.log("新建图层 id:", layerId.getValueFromCpp());
  }

  // ④ 遍历所有图层
  layerTable.getAllRecordId().forEach((idObj) => {
    const rec = idObj.getMcDbLayerTableRecord();
    if (!rec) return;
    // rec.name / rec.isOff / rec.color / rec.linetypeObjectId.getMcDbLinetypeTableRecord()?.name
  });
}

export function setupLayerLinetypeTableAccess(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "图层/线型表访问：getLa";
  btn.onclick = () => {
    runLayerLinetypeTableAccess().catch((e) => console.error("[layer-linetype-table-access]", e));
  };
  toolbar.appendChild(btn);
}