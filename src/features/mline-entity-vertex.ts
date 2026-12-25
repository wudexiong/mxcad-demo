// src/features/mline-entity-vertex.ts — 功能模块：多线实体：McDbMLine setStyleName + setJustification/setScale + addVertex/getVertexCount 顶点管理
// 知识点 id: mline-entity-vertex（agent 训练语料）｜ 生成: 2026-12-25T03:41:48.583Z｜ generatedBy: template
import { McDbMLine, McGePoint3d, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMlineEntityVertex() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建多线（坑：McDbMLine 是 McDbCustomEntity 子类）
  const mline = new McDbMLine();

  // ② 样式（坑：读默认名再设回，避免设置不存在的样式名）
  const styleName = mline.getStyleName();
  mline.setStyleName(styleName);

  // ③ 对正/比例（坑：对正 0顶/1中/2底；比例默认 1.0）
  mline.setJustification(1);   // 中部
  mline.setScale(1.0);

  // ④ 加顶点（坑：addVertex 逐点追加）
  mline.addVertex(new McGePoint3d(0, 0, 0));
  mline.addVertex(new McGePoint3d(50, 0, 0));
  mline.addVertex(new McGePoint3d(50, 50, 0));
  mline.addVertex(new McGePoint3d(0, 50, 0));
  mxcad.drawEntity(mline);

  // ⑤ 读回（坑：getVertexAt 返回 McGePoint3d | null，需判空）
  console.log("顶点数:", mline.getVertexCount());
  const v1 = mline.getVertexAt(1);
  if (v1) console.log("顶点1: x=", v1.x);

  // ⑥ 插/删/闭合（坑：insertVertexAt(i,pt) 插、removeVertexAt(i) 删、setIsClosed 闭合）
  mline.insertVertexAt(1, new McGePoint3d(25, 0, 0));
  mline.removeVertexAt(0);
  mline.setIsClosed(true);
  console.log("插入删除后顶点数:", mline.getVertexCount(), "闭合:", mline.getIsClosed());

  mxcad.updateDisplay();
}

export function setupMlineEntityVertex(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "多线实体：McDbMLine";
  btn.onclick = () => {
    runMlineEntityVertex().catch((e) => console.error("[mline-entity-vertex]", e));
  };
  toolbar.appendChild(btn);
}