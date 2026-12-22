// src/features/measuring-angle-intersect.ts — 功能模块：角度测量：两直线 IntersectWith(kExtendBoth) 交点 + MxDb2LineAngularDimension 显示（平行 isEmpty 判）
// 知识点 id: measuring-angle-intersect（agent 训练语料）｜ 生成: 2026-12-22T08:53:22.467Z｜ generatedBy: template
import { MxCpp, McDbLine, McGePoint3d, McDb, MxCADResbuf, MxCADUiPrEntity } from "mxcad";
import { MxDb2LineAngularDimension, MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMeasuringAngleIntersect() {

  // ① 选两条直线（真实命令 Mx_MEASUREGEOM → 角度模式）
  const getEnt = new MxCADUiPrEntity();
  const resBuf = new MxCADResbuf();
  resBuf.AddMcDbEntityTypes("LINE,LWPOLYLINE");
  getEnt.setFilter(resBuf);
  getEnt.setMessage("选择第一条直线");
  const objId1 = await getEnt.go();
  const ent1 = objId1?.getMcDbEntity();
  if (!(ent1 instanceof McDbLine)) return;
  const pt1 = ent1.startPoint, pt2 = ent1.endPoint;

  getEnt.setMessage("选择第二条直线");
  const objId2 = await getEnt.go();
  const ent2 = objId2?.getMcDbEntity();
  if (!(ent2 instanceof McDbLine)) return;
  const pt3 = ent2.startPoint, pt4 = ent2.endPoint;

  // ② 求交点（坑：返回 McGePoint3d[]；isEmpty 判平行，勿直接 .at(0)）
  const intersectPoints = new McDbLine(pt1, pt2)
    .IntersectWith(new McDbLine(pt3, pt4), McDb.Intersect.kExtendBoth);
  if (intersectPoints.isEmpty()) { MxFun.acutPrintf("直线是平行的"); return; }
  const intersectPoint = intersectPoints.at(0); // 交点

  // ③ 角度标注实体（坑：mxdraw 实体，用 THREE.Vector3；getAngle 返回度数）
  const angleDim = new MxDb2LineAngularDimension();
  angleDim.center = intersectPoint.toVector3();
  angleDim.pt1 = pt1.toVector3();
  angleDim.pt2 = pt3.toVector3();
  angleDim.offsetDist = 0;

  // ④ 显示（坑：addToCurrentSpace 加 mxdraw 实体；acutPrintf 输出）
  MxFun.addToCurrentSpace(angleDim);
  const angle = angleDim.getAngle(); // 度数
  MxFun.acutPrintf("角度 = " + angle + "°");
}

export function setupMeasuringAngleIntersect(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "角度测量：两直线 Inter";
  btn.onclick = () => {
    runMeasuringAngleIntersect().catch((e) => console.error("[measuring-angle-intersect]", e));
  };
  toolbar.appendChild(btn);
}