// src/features/polyline-vertex-edit.ts — 功能模块：多段线顶点编辑：setPointAt 移动 + setBulgeAt 凸度 + addVertexAt 插入 + removeVertexAt 删除
// 知识点 id: polyline-vertex-edit（agent 训练语料）｜ 生成: 2026-12-22T07:58:12.079Z｜ generatedBy: template
import { McDbPolyline, McGePoint3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPolylineVertexEdit() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建多段线（3 个顶点）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(20, 0, 0));
  pl.addVertexAt(new McGePoint3d(20, 10, 0));
  mxcad.drawEntity(pl);

  // ② 移动顶点：setPointAt(index, pt)
  pl.setPointAt(1, new McGePoint3d(25, 5, 0)); // 第 2 个顶点 → (25,5)

  // ③ 设凸度：setBulgeAt(index, bulge)（0=直线，>0=逆时针弧）
  pl.setBulgeAt(0, 0.5); // 第 1 段变成弧

  // ④ 插入顶点：addVertexAt(pt, bulge?, startWidth?, endWidth?, index?)
  pl.addVertexAt(new McGePoint3d(10, -5, 0), 0, 0, 0, 1); // 插到 index=1

  // ⑤ 删除顶点：removeVertexAt(index)（返回 boolean）
  pl.removeVertexAt(2); // 删第 3 个顶点

  mxcad.updateDisplay(); // 坑：改完顶点须刷新显示
  MxFun.acutPrintf(`顶点数 ${pl.numVerts()}`);
}

export function setupPolylineVertexEdit(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "多段线顶点编辑：setPoi";
  btn.onclick = () => {
    runPolylineVertexEdit().catch((e) => console.error("[polyline-vertex-edit]", e));
  };
  toolbar.appendChild(btn);
}