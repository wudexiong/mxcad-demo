// src/features/entity-transform-family.ts — 功能模块：实体变换族：move 平移 + rotate 旋转(弧度) + mirror 镜像 + scaleEntity 缩放 + transformBy 仿射矩阵
// 知识点 id: entity-transform-family（agent 训练语料）｜ 生成: 2026-12-22T09:06:24.655Z｜ generatedBy: template
import { MxCpp, McDbLine, McGePoint3d, McGeMatrix3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEntityTransformFamily() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(20, 0, 0));
  const lineId = mxcad.drawEntity(line);
  const ent = lineId.getMcDbEntity()!;

  // ① 平移：从 A 移到 B（坑：原地变换，返回 boolean）
  const ok = ent.move(new McGePoint3d(0, 0, 0), new McGePoint3d(10, 10, 0)); // true=成功

  // ② 旋转：绕基点，角度是弧度（坑：非度；Math.PI/2 = 90°）
  ent.rotate(new McGePoint3d(10, 10, 0), Math.PI / 2);

  // ③ 镜像：沿两点直线
  ent.mirror(new McGePoint3d(0, 0, 0), new McGePoint3d(0, 20, 0));

  // ④ 缩放：绕基点缩放（<1 缩小、>1 放大）
  ent.scaleEntity(new McGePoint3d(10, 10, 0), 2);

  // ⑤ 仿射矩阵（坑：最通用——构造 McGeMatrix3d 再变换）
  const mat = new McGeMatrix3d();
  mat.setCoordSystem(
    new McGePoint3d(5, 5, 0),      // 原点
    new McGeVector3d(1, 0, 0),     // X 轴
    new McGeVector3d(0, 2, 0),     // Y 轴（缩放 2）
    new McGeVector3d(0, 0, 1)      // Z 轴
  );
  ent.transformBy(mat);

  mxcad.updateDisplay();
}

export function setupEntityTransformFamily(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "实体变换族：move 平移 ";
  btn.onclick = () => {
    runEntityTransformFamily().catch((e) => console.error("[entity-transform-family]", e));
  };
  toolbar.appendChild(btn);
}