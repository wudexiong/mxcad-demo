// src/features/mline-draw-preview.ts — 功能模块：MLINE 多线：McDbMLine 实体（对正 0上/1中/2下/-1无 + 比例>0 + 顶点/闭合）+ setUserDraw 动态预览画临时副本
// 知识点 id: mline-draw-preview（agent 训练语料）｜ 生成: 2026-12-22T04:13:02.463Z｜ generatedBy: template
import { MxCpp, McDbMLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMlineDrawPreview() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 多线实体：对正（justification）+ 比例（scale>0）+ 样式
  const mline = new McDbMLine();
  // 对正映射：0=上(Top)、1=中(Middle,默认)、2=下(Bottom)、-1=无(None)——非布尔、非枚举，是数字
  mline.setJustification(1);          // 中部对齐
  // 比例必须 > 0，否则 setScale 不生效（0/负数被忽略）
  const scale = 2;
  if (scale > 0) mline.setScale(scale);
  // 样式来自样式字典（McDbMLineStyleDictionary / getNamedObjectsDictionary 的 MLINESTYLE 字典）
  // mline.setStyleName("Standard");   // 无样式名时用默认样式

  // ② 顶点序列：addVertex 逐点加（多线是多段折线，可闭合）
  mline.addVertex(new McGePoint3d(0, 0, 0));
  mline.addVertex(new McGePoint3d(200, 0, 0));
  mline.addVertex(new McGePoint3d(200, 100, 0));
  mline.addVertex(new McGePoint3d(0, 100, 0));

  // ③ 撤销上一顶点：removeVertexAt(getVertexCount()-1)——必须与预览点数组同步 pop
  mline.removeVertexAt(mline.getVertexCount() - 1);
  mline.addVertex(new McGePoint3d(0, 100, 0));   // 补回

  // ④ 闭合：≥3 个顶点才可 setIsClosed(true)，否则忽略/报错
  if (mline.getVertexCount() >= 3) mline.setIsClosed(true);

  // ⑤ 落库
  mxcad.drawEntity(mline);
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupMlineDrawPreview(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "MLINE 多线：McDbM";
  btn.onclick = () => {
    runMlineDrawPreview().catch((e) => console.error("[mline-draw-preview]", e));
  };
  toolbar.appendChild(btn);
}