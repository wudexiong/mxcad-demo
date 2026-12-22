// src/features/entity-clone-deepcopy.ts — 功能模块：实体克隆：ent.clone() 深拷贝（as McDbXxx 转型）+ 跨块记录复制 appendAcDbEntity
// 知识点 id: entity-clone-deepcopy（agent 训练语料）｜ 生成: 2026-12-22T08:03:58.584Z｜ generatedBy: template
import { McDbArc, McDbLine, McDbBlockTableRecord, McGePoint3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEntityCloneDeepcopy() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建原实体（弧）
  const arc = new McDbArc(new McGePoint3d(0, 0, 0), 10, 0, Math.PI / 2);
  arc.setDatabase(mxcad.getDatabase());
  arc.colorIndex = 1;

  // ② 克隆 + 转型（clone() 返回 McDbObject | null，须 as 转型）
  const copy = arc.clone() as McDbArc; // 深拷贝，独立对象
  copy.colorIndex = 3; // 改克隆不影响原实体
  MxFun.acutPrintf(`原色 ${arc.colorIndex}，克隆色 ${copy.colorIndex}`);

  // ③ 克隆落库（不自动入库，须 drawEntity）
  const ent = mxcad.drawEntity(copy);

  // ④ 跨块记录复制：把克隆追加到块表记录
  const db = mxcad.getDatabase();
  const blkRec = db.getBlockTable().get("*Model_Space")?.getMcDbBlockTableRecord() as McDbBlockTableRecord;
  blkRec.appendAcDbEntity(copy as any); // 追加到块记录（跨块复制）

  mxcad.updateDisplay();
  MxFun.acutPrintf(`已克隆并追加：${ent.objectName}`);
}

export function setupEntityCloneDeepcopy(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "实体克隆：ent.clone";
  btn.onclick = () => {
    runEntityCloneDeepcopy().catch((e) => console.error("[entity-clone-deepcopy]", e));
  };
  toolbar.appendChild(btn);
}