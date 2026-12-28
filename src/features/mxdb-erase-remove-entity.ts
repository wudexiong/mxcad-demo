// src/features/mxdb-erase-remove-entity.ts — 功能模块：移除 MxDb 显示对象：mxcad.mxdraw.eraseMxEntity(id) 返回 boolean + objectId() 取 id
// 知识点 id: mxdb-erase-remove-entity（agent 训练语料）｜ 生成: 2026-12-28T03:32:26.688Z｜ generatedBy: template
import { MxCpp, McGePoint3d } from "mxcad";
import { MxDbRect, MxDbText } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxdbEraseRemoveEntity() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 创建 MxDb 显示对象（坑：MxDbRect/MxDbText 从 mxdraw；pt1/pt2/position 是 THREE.Vector3——McGePoint3d.toVector3()）
  //    真实：usePrint.ts:541/567（MxDbRect + MxDbText 打印框/文字标记；见 [[mxdb-display-rect-text]]）
  const box = new MxDbRect();
  box.pt1 = new McGePoint3d(0, 0, 0).toVector3();
  box.pt2 = new McGePoint3d(200, 100, 0).toVector3();
  box.setLineWidth(2);
  box.color = 0xFF0000;

  const label = new MxDbText();
  label.text = "临时打印框";
  label.position = new McGePoint3d(0, 105, 0).toVector3();
  label.height = 5;
  label.color = 0xFF0000;

  // ② 上场景（坑：addMxEntity(ent) 返回 number——entity 的 objectId；不落库）
  //    真实：usePrint.ts addMxEntity(box)/addMxEntity(text)
  const boxId = mxcad.mxdraw.addMxEntity(box);
  const textId = mxcad.mxdraw.addMxEntity(label);
  console.log("显示对象 id:", boxId, textId);

  // ③ 移除（坑：eraseMxEntity(id) 接收 number（objectId）；返回 boolean；id 用 entity.objectId() 或 addMxEntity 返回值）
  //    真实：usePrint.ts:606-607 mxcad.mxdraw.eraseMxEntity(text.objectId()); eraseMxEntity(box.objectId())
  const ok1 = mxcad.mxdraw.eraseMxEntity(box.objectId());
  const ok2 = mxcad.mxdraw.eraseMxEntity(label.objectId());
  console.log("移除:", ok1, ok2);

  // ④ 刷新（坑：移除后 updateDisplay() 重绘；MxDb 显示对象非数据库实体不参与 undo/保存）
  mxcad.updateDisplay();
}

export function setupMxdbEraseRemoveEntity(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "移除 MxDb 显示对象：m";
  btn.onclick = () => {
    runMxdbEraseRemoveEntity().catch((e) => console.error("[mxdb-erase-remove-entity]", e));
  };
  toolbar.appendChild(btn);
}