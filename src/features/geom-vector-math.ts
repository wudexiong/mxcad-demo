// src/features/geom-vector-math.ts — 功能模块：几何向量运算：McGePoint3d addvec/sub/distanceTo + McGeVector3d rotateBy/normalize/perpVector
// 知识点 id: geom-vector-math（agent 训练语料）｜ 生成: 2026-12-22T09:14:32.452Z｜ generatedBy: template
import { McGePoint3d, McGeVector3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runGeomVectorMath() {

  const pt1 = new McGePoint3d(0, 0, 0);
  const pt2 = new McGePoint3d(20, 0, 0);

  // —— McGePoint3d（点）——
  const vec = pt2.sub(pt1);            // 点-点 → 向量（20,0,0）
  const dist = pt1.distanceTo(pt2);    // 距离 = 20
  const moved = pt1.clone().addvec(vec); // 点+向量 → 点（先 clone 再平移）
  // moved 与 pt1 同点（pt1 未变——坑：addvec 原地改 this）

  // —— McGeVector3d（向量）——
  const dir = vec.clone().normalize();  // 单位方向（1,0,0）
  const offset = dir.mult(5);           // 缩放（5,0,0）
  const perp = dir.clone().perpVector(); // 垂直（逆时针 90°）
  const reversed = dir.clone().negate(); // 反向（-1,0,0）
  const rotated = dir.clone().rotateBy(Math.PI / 2); // 绕 Z 轴旋转 90°（弧度）

  // —— 角度 / 点积 / 叉积 ——
  const ang = dir.angleTo1(new McGeVector3d(0, 1, 0)); // 两向量夹角（弧度）
  const dot = dir.dotProduct(new McGeVector3d(0, 1, 0)); // 点积 = 0（垂直）
  const cross = dir.crossProduct(new McGeVector3d(0, 1, 0)); // 叉积 = 向量

  // —— 典型链式（真实命令 Mx_lengthen：沿方向延长）——
  const startPoint = new McGePoint3d(0, 0, 0);
  const endPoint = new McGePoint3d(20, 0, 0);
  const newPoint = startPoint.clone().addvec(
    startPoint.sub(endPoint).normalize().mult(10) // 起点指向终点的反方向 × 10
  ); // 注意先 normalize 再 mult（坑：否则长度失真）
}

export function setupGeomVectorMath(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "几何向量运算：McGePoi";
  btn.onclick = () => {
    runGeomVectorMath().catch((e) => console.error("[geom-vector-math]", e));
  };
  toolbar.appendChild(btn);
}