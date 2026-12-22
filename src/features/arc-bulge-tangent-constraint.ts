// src/features/arc-bulge-tangent-constraint.ts — 功能模块：圆弧鼓度求解：切线约束 + 中垂线 ∩ 切法线 = 圆心 + angleTo1 选弧侧 + calcBulge
// 知识点 id: arc-bulge-tangent-constraint（agent 训练语料）｜ 生成: 2026-12-22T06:44:44.071Z｜ generatedBy: template
import { MxCpp, McDbLine, McDbPolyline, McGePoint3d, McGeVector3d, MxCADUtility, McDb } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runArcBulgeTangentConstraint() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 已知：起点、终点、起点处切线方向 → 求圆弧鼓度
  const first = new McGePoint3d(0, 0, 0);
  const next = new McGePoint3d(80, 40, 0);
  const tangent = new McGeVector3d(1, 0.2, 0);

  // ② 鼓度求解（切线约束 → 圆心 → 弧侧 → bulge）
  const bulge = calcArcBulgeFromTangent(first, next, tangent);

  // ③ 画多段线（圆弧段：起点 bulge 终点）
  const pl = new McDbPolyline();
  pl.addVertexAt(first, bulge);
  pl.addVertexAt(next);
  mxcad.drawEntity(pl);
  mxcad.updateDisplay();

  MxFun.acutPrintf(`bulge = ${bulge.toFixed(4)}`);

  // ④ 鼓度由切线约束求解：弦中垂线 ∩ 切法线 = 圆心 → radius → angleTo1 选弧侧 → calcBulge
  function calcArcBulgeFromTangent(firstPoint: McGePoint3d, nextPoint: McGePoint3d, vecArcTangent: McGeVector3d): number {
    if (firstPoint.isEqualTo(nextPoint)) return 0.0; // 坑：重合点无弧
    const midPt = firstPoint.c().addvec(nextPoint.c().sub(firstPoint).mult(0.5)); // 弦中点
    let vecMid = nextPoint.c().sub(firstPoint);
    vecMid.rotateBy(Math.PI / 2.0, McGeVector3d.kZAxis); // 弦中垂线方向
    const tmpMidLine = new McDbLine(midPt, midPt.c().addvec(vecMid)); // 中垂线
    const vecVertical = vecArcTangent.c();
    vecVertical.rotateBy(Math.PI / 2.0, McGeVector3d.kZAxis); // 切法线方向
    const tmpVerticalLine = new McDbLine(firstPoint, firstPoint.c().addvec(vecVertical)); // 过起点切法线
    const aryPoint = tmpMidLine.IntersectWith(tmpVerticalLine, McDb.Intersect.kExtendBoth); // 坑：返回数组对象
    if (aryPoint.isEmpty()) return 0.0;
    const arcCenPoint = aryPoint.at(0); // 圆心 = 两直线交点
    const dR = arcCenPoint.distanceTo(firstPoint); // 半径
    vecMid.normalize();
    vecMid.mult(dR);
    const arcMidPt1 = arcCenPoint.c().addvec(vecMid);
    const arcMidPt2 = arcCenPoint.c().subvec(vecMid);
    const vecArcDir1 = arcMidPt1.c().sub(firstPoint);
    const vecArcDir2 = arcMidPt2.c().sub(firstPoint);
    let arcMidPt = arcMidPt1;
    if (vecArcDir1.angleTo1(vecArcTangent) > vecArcDir2.angleTo1(vecArcTangent)) {
      arcMidPt = arcMidPt2; // 选与切线方向一致的弧侧
    }
    return MxCADUtility.calcBulge(firstPoint, arcMidPt, nextPoint).val;
  }
}

export function setupArcBulgeTangentConstraint(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "圆弧鼓度求解：切线约束 + ";
  btn.onclick = () => {
    runArcBulgeTangentConstraint().catch((e) => console.error("[arc-bulge-tangent-constraint]", e));
  };
  toolbar.appendChild(btn);
}