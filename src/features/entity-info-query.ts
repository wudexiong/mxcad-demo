// src/features/entity-info-query.ts — 功能模块：实体信息查询：userSelect 选对象 → getMcDbEntity → instanceof 类型分发 → 读 layer/句柄/长度/面积
// 知识点 id: entity-info-query（agent 训练语料）｜ 生成: 2026-12-22T06:23:59.064Z｜ generatedBy: template
import { MxCpp, McDbLine, McDbPolyline, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEntityInfoQuery() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画两个实体（作为查询对象）
  const line = new McDbLine();
  line.startPoint = new McGePoint3d(0, 0, 0);
  line.endPoint = new McGePoint3d(30, 40, 0);
  const lineId = mxcad.drawEntity(line);
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(30, 40, 0));
  pl.addVertexAt(new McGePoint3d(60, 40, 0));
  pl.isClosed = true;
  const plId = mxcad.drawEntity(pl);
  mxcad.updateDisplay();

  // ② 实体信息查询：id → getMcDbEntity → instanceof 类型分发 → 读属性（公共 + 专属）
  const ent = lineId.getMcDbEntity();
  if (ent instanceof McDbLine) {
    // 直线：长度/角度（坑：getLength() 返回 { val }）
    const dx = ent.endPoint.x - ent.startPoint.x;
    const dy = ent.endPoint.y - ent.startPoint.y;
    MxFun.acutPrintf(`直线 图层=${ent.layer} 句柄=${ent.getHandle()} 长度=${ent.getLength().val.toFixed(4)} 角度=${Math.floor(Math.atan2(dy, dx) * 180 / Math.PI)}`);
  }
  const plEnt = plId.getMcDbEntity();
  if (plEnt instanceof McDbPolyline) {
    // 多段线：闭合/面积/周长/顶点数（getArea/getLength 返回 { val }）
    MxFun.acutPrintf(`多段线 闭合=${plEnt.isClosed} 面积=${plEnt.getArea().val.toFixed(4)} 周长=${plEnt.getLength().val.toFixed(4)} 顶点=${plEnt.numVerts()}`);
  }
}

export function setupEntityInfoQuery(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "实体信息查询：userSel";
  btn.onclick = () => {
    runEntityInfoQuery().catch((e) => console.error("[entity-info-query]", e));
  };
  toolbar.appendChild(btn);
}