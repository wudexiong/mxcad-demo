// src/features/matrix-transform-ops.ts — 功能模块：矩阵运算：McGeMatrix3d setToTranslation/setToRotation/setToScaling + postMultBy + invert
// 知识点 id: matrix-transform-ops（agent 训练语料）｜ 生成: 2026-12-22T09:31:42.192Z｜ generatedBy: template
import { McGeMatrix3d, McGeVector3d, McGePoint3d, MxCpp, McDbLine } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMatrixTransformOps() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 构造（坑：返回 this 可链式；setToRotation 弧度 + center 绕中心）
  const mat = new McGeMatrix3d();                    // 恒等
  mat.setToTranslation(new McGeVector3d(10, 20, 0)); // 平移
  // mat.setToRotation(Math.PI / 2, McGeVector3d.kZAxis, new McGePoint3d(0, 0, 0)); // 绕 Z 轴 90°（弧度）
  // mat.setToScaling(2, new McGePoint3d(0, 0, 0));  // 绕原点缩放 2
  // mat.setMirror(new McGePoint3d(0,0,0), new McGePoint3d(0,1,0)); // 沿 Y 轴镜像

  // ② 复合（坑：postMultBy 顺序敏感；也可 setToProduct(m1, m2)）
  const rot = new McGeMatrix3d().setToRotation(Math.PI / 2, McGeVector3d.kZAxis, new McGePoint3d(0, 0, 0));
  const composed = new McGeMatrix3d().setToTranslation(new McGeVector3d(10, 0, 0));
  composed.postMultBy(rot); // composed = 平移 × 旋转

  // ③ 运算
  const inv = composed.clone().invert();  // 求逆（坑：invert 就地改，先 clone）
  const isSingular = composed.isSingular(); // 是否奇异（不可逆）
  const det = composed.det();             // 行列式

  // ④ 应用（坑：transformBy 是点/实体的方法，不是矩阵的）
  const pt = new McGePoint3d(0, 0, 0);
  pt.transformBy(composed); // 点应用矩阵
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(20, 0, 0));
  mxcad.drawEntity(line).getMcDbEntity()!.transformBy(composed); // 实体应用矩阵
  mxcad.updateDisplay();
}

export function setupMatrixTransformOps(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "矩阵运算：McGeMatri";
  btn.onclick = () => {
    runMatrixTransformOps().catch((e) => console.error("[matrix-transform-ops]", e));
  };
  toolbar.appendChild(btn);
}