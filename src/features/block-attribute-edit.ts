// src/features/block-attribute-edit.ts — 功能模块：块属性编辑：getAllAttribute 读 → McDbAttribute 改 → assertObjectModification 提交
// 知识点 id: block-attribute-edit（agent 训练语料）｜ 生成: 2026-12-22T05:42:41.258Z｜ generatedBy: template
import { MxCpp, McDbAttribute, McDbAttributeDefinition, McDbBlockReference, McDbBlockTableRecord, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runBlockAttributeEdit() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 创建带属性的块（块表记录 + 几何 + 属性定义）
  const block = new McDbBlockTableRecord();
  block.name = "_AttrBlock";
  const blockId = mxcad.getDatabase().getBlockTable().add(block);     // 加入块表 → 返回 id
  const blkRec = blockId.getMcDbBlockTableRecord() as McDbBlockTableRecord;  // 坑：add 后重取记录
  blkRec.origin = new McGePoint3d(0, 0, 0);
  const rect = new McDbPolyline();                                    // 块几何
  rect.addVertexAt(new McGePoint3d(0, 0, 0));
  rect.addVertexAt(new McGePoint3d(0, 40, 0));
  rect.addVertexAt(new McGePoint3d(40, 40, 0));
  rect.addVertexAt(new McGePoint3d(40, 0, 0));
  rect.isClosed = true;
  blkRec.appendAcDbEntity(rect);
  const attribDef = new McDbAttributeDefinition();                    // 属性定义
  attribDef.prompt = "请输入编号";
  attribDef.tag = "TAGNUMBER";
  attribDef.position = new McGePoint3d(20, 20, 0);
  attribDef.alignmentPoint = new McGePoint3d(20, 20, 0);
  attribDef.height = 8;
  attribDef.isInvisible = false;
  blkRec.appendAcDbEntity(attribDef);                                 // 属性定义加进块记录

  // ② 插入块引用（块引用实例化属性）
  const blkRef = new McDbBlockReference();
  blkRef.blockTableRecordId = blockId;
  blkRef.position = new McGePoint3d(0, 0, 0);
  mxcad.drawEntity(blkRef);

  // ③ 读属性：getAllAttribute → McDbAttribute（坑：属性是 McDbAttribute 实体，继承 McDbText）
  const attrIds = blkRef.getAllAttribute();
  const attr = attrIds[0]?.getMcDbEntity() as McDbAttribute;
  if (attr) {
    // ④ 改属性值/样式 + 重对齐
    attr.textString = "A-001";        // 属性值（默认空/标签）
    attr.height = 8;
    attr.rotation = 0;
    attr.adjustAlignment();           // 重新对齐（改文字后）
  }

  // ⑤ 提交修改 + 刷新（坑：必须 assertObjectModification 才生效）
  blkRef.assertObjectModification();
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupBlockAttributeEdit(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "块属性编辑：getAllAt";
  btn.onclick = () => {
    runBlockAttributeEdit().catch((e) => console.error("[block-attribute-edit]", e));
  };
  toolbar.appendChild(btn);
}