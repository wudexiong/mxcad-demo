// src/features/blockedit-session-no-commit.ts — 功能模块：块编辑会话：无中间提交 API → 保存=endBlockEdit+重进 startBlockEdit（防闪动）；取消=undo 回滚到 undoMark
// 知识点 id: blockedit-session-no-commit（agent 训练语料）｜ 生成: 2026-12-22T04:06:05.645Z｜ generatedBy: template
import { MxCpp, McDbBlockReference, McDbBlockTableRecord, McDbCircle, McDbLine, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runBlockeditSessionNoCommit() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();
  const blkTable = db.getBlockTable();
  const name = "blk_edit_demo";

  // ① 幂等：清掉旧同名参照 + 块定义旧内容（重跑不重复叠加）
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
    r.name = name;                                   // 先设名再 add（块名即定义名）
    r.origin = new McGePoint3d(0, 0, 0);             // 插入基点
    blkTable.add(r);                                 // add 返回 McObjectId
  }
  const recId = blkTable.get(name);                  // 重新取（add 后对象才稳定）
  const rec = recId.getMcDbBlockTableRecord();

  // ② 块内容：一条线 + 一个矩形（直接 appendAcDbEntity 进块定义）
  rec.appendAcDbEntity(new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(120, 0, 0)));
  const rect = new McDbPolyline();
  [[0, 0], [120, 0], [120, 60], [0, 60]].forEach(([x, y]) => rect.addVertexAt(new McGePoint3d(x, y, 0)));
  rect.isClosed = true;
  rec.appendAcDbEntity(rect);

  // ③ 模型空间插一个参照（显示块内容）
  const ref = new McDbBlockReference();
  ref.blockTableRecordId = recId;
  ref.position = new McGePoint3d(200, 0, 0);
  mxcad.drawEntity(ref);

  // ④ 进入块编辑：undoMark 标记撤销点 → startBlockEdit（此后画进块定义）
  mxcad.undoMark();
  if (!mxcad.startBlockEdit(recId)) throw new Error("startBlockEdit 失败");

  // ⑤ 在块里加一个圆
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(60, 30, 0);
  circle.radius = 20;
  rec.appendAcDbEntity(circle);

  // ⑥ 保存但留在编辑器（核心坑：无中间提交 API → endBlockEdit + 重新 startBlockEdit）
  //    视图捕获/恢复防闪动；保存后打新 undoMark → 之后的取消只回滚保存后的改动
  let view: { pt1: any; pt3: any; a: number } | null = null;
  try {
    const v = mxcad.getViewCADCoord();
    const a = mxcad.mxdraw?.getViewAngle?.() ?? 0;
    if (v.pt1 && v.pt3) view = { pt1: v.pt1, pt3: v.pt3, a };
  } catch { /* 视图捕获失败不阻断 */ }
  mxcad.endBlockEdit();
  mxcad.undoMark();                                  // 保存点：之后的 undo 只到这
  if (!mxcad.startBlockEdit(recId)) throw new Error("重进块编辑失败");
  if (view) {
    try { mxcad.zoomW(view.pt1, view.pt3); if (view.a) mxcad.zoomAngle(view.a); } catch { }
  }

  // ⑦ 保存后又加一个方块（取消时应只回滚这一段）
  const sq = new McDbPolyline();
  [[30, 30], [50, 30], [50, 50], [30, 50]].forEach(([x, y]) => sq.addVertexAt(new McGePoint3d(x, y, 0)));
  sq.isClosed = true;
  rec.appendAcDbEntity(sq);

  // ⑧ 取消更改：undo 回滚到保存点（方块消失、圆保留）→ endBlockEdit
  mxcad.undo();
  mxcad.endBlockEdit();

  // ⑨ 结果：块内剩 线+矩形+圆（方块被回滚）——参照随之只显示这三样
  const finalCount = rec.getAllEntityId().length;    // === 3
  console.assert(finalCount === 3, "取消后块内应剩 3 实体，实际 " + finalCount);
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupBlockeditSessionNoCommit(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "块编辑会话：无中间提交 AP";
  btn.onclick = () => {
    runBlockeditSessionNoCommit().catch((e) => console.error("[blockedit-session-no-commit]", e));
  };
  toolbar.appendChild(btn);
}