// src/features/geom-point-line-distance-foot.ts — 功能模块：点到线段距离与垂足：crossProduct 求高 + dotProduct 投影 + 分段判断
// 知识点 id: geom-point-line-distance-foot（agent 训练语料）｜ 生成: 2026-12-25T05:52:04.493Z｜ generatedBy: template
import { McGePoint3d, McGeVector3d, McDbLine, McDbCircle, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runGeomPointLineDistanceFoot() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 点到线段距离（坑：sub 返回向量且原地改——先 clone；叉积面积/底边=高；点积判断投影位置）
  function distanceFromPointToLine(P: McGePoint3d, A: McGePoint3d, B: McGePoint3d): number {
    const Q = A.clone();
    const R = B.clone();
    const Pt = P.clone();
    const QP = Pt.sub(Q);
    const QR = R.sub(Q);
    const RP = Pt.sub(R);
    const dist1 = QP.crossProduct(QR).length() / QR.length(); // 点到直线距离（叉积高）
    const result = QP.dotProduct(QR);
    if (result < 0) return QP.length(); // 垂足在 A 外
    if (result > QR.length() ** 2) return RP.length(); // 垂足在 B 外（坑：长度平方，勿用 QR.length()）
    return dist1;
  }

  // ② 垂足（坑：t = (AP·AB)/|AB|²；t<0→A，t>1→B，否则 A+AB*t）
  function perpendicularFoot(A: McGePoint3d, B: McGePoint3d, P: McGePoint3d, extendLine = false): McGePoint3d {
    const AB = { x: B.x - A.x, y: B.y - A.y };
    const AP = { x: P.x - A.x, y: P.y - A.y };
    const lenAB2 = AB.x * AB.x + AB.y * AB.y;
    if (lenAB2 === 0 || extendLine) {
      const t = lenAB2 === 0 ? 0 : (AP.x * AB.x + AP.y * AB.y) / lenAB2;
      return new McGePoint3d(A.x + AB.x * t, A.y + AB.y * t);
    }
    const t = (AP.x * AB.x + AP.y * AB.y) / lenAB2;
    if (t < 0) return A;
    if (t > 1) return B;
    return new McGePoint3d(A.x + AB.x * t, A.y + AB.y * t);
  }

  // ③ 实测（坑：A(0,0)→B(100,0)，P(50,30)：距离 30，垂足 (50,0)）
  const A = new McGePoint3d(0, 0, 0);
  const B = new McGePoint3d(100, 0, 0);
  const P = new McGePoint3d(50, 30, 0);
  const dist = distanceFromPointToLine(P, A, B);
  const foot = perpendicularFoot(A, B, P);
  console.log("点到线段距离:", dist, "垂足:", foot.x, foot.y);

  // ④ 可视化（坑：drawEntity 画线 + 点圆；distanceTo 验证）
  mxcad.drawEntity(new McDbLine(A, B));
  mxcad.drawEntity(new McDbCircle(P.x, P.y, 0, 3));
  mxcad.drawEntity(new McDbCircle(foot.x, foot.y, 0, 2));
  console.log("垂足到 A 距离:", foot.distanceTo(A)); // 50
  mxcad.updateDisplay();
}

export function setupGeomPointLineDistanceFoot(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "点到线段距离与垂足：cros";
  btn.onclick = () => {
    runGeomPointLineDistanceFoot().catch((e) => console.error("[geom-point-line-distance-foot]", e));
  };
  toolbar.appendChild(btn);
}