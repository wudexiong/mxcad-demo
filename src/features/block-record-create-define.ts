// src/features/block-record-create-define.ts — 功能模块：创建块定义：getBlockTable().add(new McDbBlockTableRecord{name}) 建块记录 + origin 设基点 + 清空旧内容 + 克隆实体
// 知识点 id: block-record-create-define（agent 训练语料）｜ 生成: 2026-12-22T08:59:00.799Z｜ generatedBy: template
import { MxCpp, McDbBlockTableRecord, McDbBlockReference, McGePoint3d, MxCADSelectionSet } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runBlockRecordCreateDefine() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 取块表
  const blkTable = mxcad.getDatabase().getBlockTable();

  // ② 创建块定义记录（坑：add 返回 McObjectId 块记录 id）
  const blkRec = new McDbBlockTableRecord();
  blkRec.name = "MY_BLOCK";
  const blkRecId = blkTable.add(blkRec);

  // ③ 取回块记录（坑：用 getMcDbBlockTableRecord，非 getMcDbEntity）
  const blkTableRecord = blkRecId.getMcDbBlockTableRecord()!;

  // ④ 清空旧内容（重定义块时）
  blkTableRecord.getAllEntityId().forEach((id) => id.getMcDbEntity()?.erase());

  // ⑤ 选对象克隆进块（坑：clone 后 appendAcDbEntity，实体不能直接移入）
  const ss = new MxCADSelectionSet();
  if (await ss.userSelect("选择要做成块的对象")) {
    ss.forEach((id) => {
      const ent = id.getMcDbEntity();
      if (!ent) return;
      blkTableRecord.appendAcDbEntity(ent.clone() as McDbEntity);
    });
  }

  // ⑥ 设块基点（坑：origin 是插入时对齐的基点）
  const basePoint = new McGePoint3d(0, 0, 0);
  blkTableRecord.origin = basePoint;

  // ⑦ 插入块参照（坑：blockTableRecordId 指向块记录，非块名）
  const blkRef = new McDbBlockReference();
  blkRef.blockTableRecordId = blkRecId;
  blkRef.position = basePoint;
  mxcad.drawEntity(blkRef);
}

export function setupBlockRecordCreateDefine(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "创建块定义：getBlock";
  btn.onclick = () => {
    runBlockRecordCreateDefine().catch((e) => console.error("[block-record-create-define]", e));
  };
  toolbar.appendChild(btn);
}