// src/features/currentspace-boundingbox-extent.ts — 功能模块：模型空间范围：currentSpace.getBoundingBox()（{minPt,maxPt} 全图外包）+ invalidBoundingBoxBuffer 刷新
// 知识点 id: currentspace-boundingbox-extent（agent 训练语料）｜ 生成: 2026-12-25T03:28:45.131Z｜ generatedBy: template
import { McDbCircle, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurrentspaceBoundingboxExtent() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画几个实体（坑：空间级外包覆盖当前空间所有实体）
  mxcad.drawEntity(new McDbCircle(0, 0, 0, 10));
  mxcad.drawEntity(new McDbCircle(100, 50, 0, 20));

  // ② 取当前空间（坑：currentSpace 是 McDbBlockTableRecord，非实体）
  const space = mxcad.getDatabase().currentSpace;

  // ③ 全图外包（坑：返回 {minPt, maxPt, ret}，minPt/maxPt 是 McGePoint3d）
  const { minPt, maxPt, ret } = space.getBoundingBox();
  if (ret) {
    console.log(`全图范围: (${minPt.x},${minPt.y}) ~ (${maxPt.x},${maxPt.y})`);
  }

  // ④ 改实体后强刷外包缓存（坑：invalidBoundingBoxBuffer 强制重算）
  mxcad.drawEntity(new McDbCircle(-50, -30, 0, 5));
  space.invalidBoundingBoxBuffer();
  const { minPt: min2, maxPt: max2 } = space.getBoundingBox();
  console.log(`刷新后范围: (${min2.x},${min2.y}) ~ (${max2.x},${max2.y})`);

  mxcad.updateDisplay();
}

export function setupCurrentspaceBoundingboxExtent(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "模型空间范围：current";
  btn.onclick = () => {
    runCurrentspaceBoundingboxExtent().catch((e) => console.error("[currentspace-boundingbox-extent]", e));
  };
  toolbar.appendChild(btn);
}