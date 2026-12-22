// src/features/findentatpoint-pick-entity.ts — 功能模块：点选实体：MxCADUtility.findEntAtPoint(x, y, z, 搜索范围?, 过滤?) → McObjectId（拾取点处实体）
// 知识点 id: findentatpoint-pick-entity（agent 训练语料）｜ 生成: 2026-12-22T07:07:29.897Z｜ generatedBy: template
import { MxCpp, MxCADResbuf, MxCADUtility, McDbCircle, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runFindentatpointPickEntity() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画直线 + 圆（拾取对象）
  mxcad.drawEntity(new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0)));
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(50, 30, 0);
  circle.radius = 20;
  mxcad.drawEntity(circle);
  mxcad.updateDisplay();

  // ② 坐标点选（坑：返回 McObjectId，用 isNull() 判未拾取到；点 (50,0,0) 在直线上拾取直线）
  const id = MxCADUtility.findEntAtPoint(50, 0, 0);
  if (!id.isNull()) {
    const ent = id.getMcDbEntity();
    MxFun.acutPrintf(`拾取到: ${ent.objectName}`);
  }

  // ③ 带过滤（坑：过滤用 MxCADResbuf，限定只选圆）
  const filter = new MxCADResbuf();
  filter.AddMcDbEntityTypes("CIRCLE");
  const circleId = MxCADUtility.findEntAtPoint(50, 30, 0, 5, filter); // 第 4 参搜索半径 5
  if (!circleId.isNull()) {
    MxFun.acutPrintf(`过滤后拾取到圆`);
  }
}

export function setupFindentatpointPickEntity(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "点选实体：MxCADUtil";
  btn.onclick = () => {
    runFindentatpointPickEntity().catch((e) => console.error("[findentatpoint-pick-entity]", e));
  };
  toolbar.appendChild(btn);
}