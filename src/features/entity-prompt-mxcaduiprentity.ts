// src/features/entity-prompt-mxcaduiprentity.ts — 功能模块：实体选择：MxCADUiPrEntity + setFilter(AddMcDbEntityTypes) + go() 返回 McObjectId
// 知识点 id: entity-prompt-mxcaduiprentity（agent 训练语料）｜ 生成: 2026-12-22T07:33:14.275Z｜ generatedBy: template
import { MxCADUiPrEntity, MxCADResbuf, McDbEntity, MxCpp } from "mxcad";
import { DetailedResult } from "mxdraw";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEntityPromptMxcaduiprentity() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 实体选择（坑：go() 返回 McObjectId，不是 number|null）
  const getEnt = new MxCADUiPrEntity();

  // ② 筛选：只允许圆/弧/直线/多段线（AddMcDbEntityTypes 只认逗号分隔类型名串）
  const filter = new MxCADResbuf();
  filter.AddMcDbEntityTypes("CIRCLE,ARC,LINE,LWPOLYLINE");
  getEnt.setFilter(filter);

  getEnt.setMessage("选择圆、圆弧或直线");
  const entId = await getEnt.go(); // 坑：返回 McObjectId

  // ③ 判退出原因（ESC/程序中止 vs 空回车/右键=放弃）
  const result = getEnt.getDetailedResult();
  if (result === DetailedResult.kEcsIn || result === DetailedResult.kCodeAbort) {
    MxFun.acutPrintf("已取消");
    return;
  }
  if (entId.isNull()) { MxFun.acutPrintf("未选择对象"); return; }

  // ④ 读对象 + 拾取点
  const ent = entId.getMcDbEntity(); // McDbEntity | undefined
  const pick = getEnt.pickPoint(); // McGePoint3d（屏上拾取点）
  if (ent) {
    ent.colorIndex = 1; // 高亮
    mxcad.updateDisplay();
    MxFun.acutPrintf(`已选择 ${ent.objectName}，拾取点 (${pick.x.toFixed(1)}, ${pick.y.toFixed(1)})`);
  }
}

export function setupEntityPromptMxcaduiprentity(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "实体选择：MxCADUiPr";
  btn.onclick = () => {
    runEntityPromptMxcaduiprentity().catch((e) => console.error("[entity-prompt-mxcaduiprentity]", e));
  };
  toolbar.appendChild(btn);
}