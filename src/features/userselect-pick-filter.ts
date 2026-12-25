// src/features/userselect-pick-filter.ts — 功能模块：交互选实体：MxCADUtility.userSelect(提示, MxCADResbuf 类型过滤) → McObjectId[]
// 知识点 id: userselect-pick-filter（agent 训练语料）｜ 生成: 2026-12-25T04:07:47.335Z｜ generatedBy: template
import { MxCpp, MxCADUtility, MxCADResbuf } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runUserselectPickFilter() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 类型过滤（坑：AddMcDbEntityTypes 逗号分隔实体类型名）
  const filter = new MxCADResbuf();
  filter.AddMcDbEntityTypes("CIRCLE,ARC,LINE,LWPOLYLINE,ELLIPSE");

  // ② 交互选实体（坑：userSelect 返回 McObjectId[]，交互选择）
  const ids = await MxCADUtility.userSelect("选择对象", filter);
  const id = ids[0];
  if (!id) return;
  const ent = id.getMcDbEntity();
  if (!ent) return;
  console.log("选中实体:", ent.getTypeName(), "| 选中数:", ids.length);
}

export function setupUserselectPickFilter(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "交互选实体：MxCADUti";
  btn.onclick = () => {
    runUserselectPickFilter().catch((e) => console.error("[userselect-pick-filter]", e));
  };
  toolbar.appendChild(btn);
}