// src/features/insert-block-dynamic-scale-attributes.ts — 功能模块：INSERT 块插入：scaleFactors 非均匀动态比例（≠setScale 均匀）+ 旋转绕插入点（弧度）+ explode 分解
// 知识点 id: insert-block-dynamic-scale-attributes（agent 训练语料）｜ 生成: 2026-12-22T04:22:07.063Z｜ generatedBy: template
import { MxCpp, McDbBlockReference, McDbBlockTableRecord, McDbCircle, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runInsertBlockDynamicScaleAttributes() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();
  const blkTable = db.getBlockTable();
  const name = "ins_demo";

  // ① 幂等：清旧同名参照 + 旧块内容（重跑不叠加）
  const modelRec = blkTable.get("*Model_Space").getMcDbBlockTableRecord();
  modelRec.getAllEntityId().forEach((id) => {
    const ent = id.getMcDbEntity?.();
    if (ent instanceof McDbBlockReference && ent.blockName === name) ent.erase();
  });
  if (blkTable.has(name)) {
    blkTable.get(name).getMcDbBlockTableRecord().getAllEntityId()
      .forEach((id) => id.getMcDbEntity?.()?.erase());
  } else {
    const r = new McDbBlockTableRecord();
    r.name = name; r.origin = new McGePoint3d(0, 0, 0);
    blkTable.add(r);
  }
  const recId = blkTable.get(name);
  const rec = recId.getMcDbBlockTableRecord();

  // ② 块内容：矩形 + 圆
  const rect = new McDbPolyline();
  [[0, 0], [100, 0], [100, 60], [0, 60]].forEach(([x, y]) => rect.addVertexAt(new McGePoint3d(x, y, 0)));
  rect.isClosed = true;
  rec.appendAcDbEntity(rect);
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(50, 30, 0);
  circle.radius = 15;
  rec.appendAcDbEntity(circle);

  // ③ 参照 A：非均匀动态比例 scaleFactors（各轴独立，≠setScale 均匀）
  const a = new McDbBlockReference();
  a.blockTableRecordId = recId;                 // 引用哪个块（须在 drawEntity 前设）
  a.position = new McGePoint3d(200, 0, 0);      // 插入点
  a.scaleFactors = new McGePoint3d(2, 1, 1);    // 坑：X 拉伸 2 倍、Y/Z 不变——非均匀
  a.rotation = Math.PI / 6;                     // 坑：旋转单位是弧度（π/6 = 30°），不是度
  mxcad.drawEntity(a);

  // ④ 参照 B：均匀比例 setScale（对比：单一数值，XYZ 同倍）
  const b = new McDbBlockReference();
  b.blockTableRecordId = recId;
  b.position = new McGePoint3d(420, 0, 0);
  b.setScale(1.5);                              // 均匀 1.5 倍
  mxcad.drawEntity(b);

  // ⑤ 分解（explode）：块参照 → 其组件实体（未入库参照也能分解）
  const c = new McDbBlockReference();
  c.blockTableRecordId = recId;
  c.position = new McGePoint3d(640, 0, 0);
  c.rotation = Math.PI / 4;
  const ret = c.explode();                      // MxCADResbuf：分解出的实体 id 列表
  for (let j = 0; j < ret.GetCount(); j++) {
    const obj = ret.AtObject(j).val;
    if (obj) mxcad.drawEntity(obj);             // 逐组件落库（原参照 c 不在库，无需 erase）
  }
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupInsertBlockDynamicScaleAttributes(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "INSERT 块插入：sca";
  btn.onclick = () => {
    runInsertBlockDynamicScaleAttributes().catch((e) => console.error("[insert-block-dynamic-scale-attributes]", e));
  };
  toolbar.appendChild(btn);
}