// src/features/wipeout-entity-mask.ts — 功能模块：遮挡实体：McDbWipeout setVertices(McGePoint3dArray) + getVertices() 读回 + drawEntity 遮挡
// 知识点 id: wipeout-entity-mask（agent 训练语料）｜ 生成: 2026-12-25T03:09:53.678Z｜ generatedBy: template
import { MxCpp, McDbWipeout, McGePoint3d, McGePoint3dArray } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runWipeoutEntityMask() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画被遮挡实体（先画，被 wipeout 盖住）
  mxcad.drawEntity(new McDbCircle(50, 50, 0, 40));

  // ② 建遮挡实体（坑：setVertices 入参是 McGePoint3dArray，append 逐点加）
  const wipeout = new McDbWipeout();
  const points = new McGePoint3dArray();
  points.append(new McGePoint3d(20, 20, 0));
  points.append(new McGePoint3d(80, 20, 0));
  points.append(new McGePoint3d(80, 80, 0));
  points.append(new McGePoint3d(20, 80, 0));
  wipeout.setVertices(points);

  // ③ 画入遮挡（坑：遮挡其后实体）
  const wipeoutId = mxcad.drawEntity(wipeout);

  // ④ 读回边界（坑：getVertices 返回 McGePoint3dArray，length() 是方法）
  const verts = wipeout.getVertices();
  console.log("边界点数:", verts.length());

  mxcad.updateDisplay();
}

export function setupWipeoutEntityMask(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "遮挡实体：McDbWipeo";
  btn.onclick = () => {
    runWipeoutEntityMask().catch((e) => console.error("[wipeout-entity-mask]", e));
  };
  toolbar.appendChild(btn);
}