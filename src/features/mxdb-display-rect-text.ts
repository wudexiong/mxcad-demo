// src/features/mxdb-display-rect-text.ts — 功能模块：MxDb 显示对象：MxDbRect 矩形框 + MxDbText 标签（pt1/pt2/text/color/height）+ addMxEntity/worldDraw
// 知识点 id: mxdb-display-rect-text（agent 训练语料）｜ 生成: 2026-12-28T02:50:29.984Z｜ generatedBy: template
import { MxCpp, McGePoint3d } from "mxcad";
import { MxDbRect, MxDbText } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxdbDisplayRectText() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const mxdraw = mxcad.getMxDrawObject();

  // ① 矩形显示对象（坑：MxDbRect pt1/pt2 = THREE.Vector3（用 McGePoint3d.toVector3()）；setLineWidth(px)；color；top() 置顶）
  //    真实：usePrint.ts:541 const rect = new MxDbRect(); rect.pt1 = minPt.toVector3(); rect.pt2 = maxPt.toVector3();
  //          rect.setLineWidth(10); rect.color = 0xff0000; rect.top()
  const rect = new MxDbRect();
  rect.pt1 = new McGePoint3d(0, 0, 0).toVector3();
  rect.pt2 = new McGePoint3d(100, 80, 0).toVector3();
  rect.setLineWidth(10);
  rect.color = 0xff0000;
  rect.top();
  mxdraw.addMxEntity(rect);

  // ② 文字显示对象（坑：MxDbText text/position/color/height/opacity/backgroundColor + setFontSize(px)/setLineWidthByPixels/setUseSmallcoordDisplay）
  //    真实：usePrint.ts:567 const text = new MxDbText(); text.text = index; text.position = pt.toVector3();
  //          text.color = 0xff0000; text.height = minPt.distanceTo(maxPt) * 0.5
  //          MxAuxiliaryLine.ts:90 text.opacity=1; text.backgroundColor=0xFFFFE1; text.setFontSize(36);
  //          text.setLineWidthByPixels(true); text.setUseSmallcoordDisplay(this.use_smallcoord_display)
  const text = new MxDbText();
  text.text = "0";
  text.position = new McGePoint3d(50, 40, 0).toVector3();
  text.color = 0xff0000;
  text.height = 10;             // 坑：CAD 高度（屏幕像素用 screenCoordLong2World/viewCoordLong2Cad 换算）
  text.opacity = 1;
  text.backgroundColor = 0xFFFFE1;
  text.setFontSize(36);
  text.setLineWidthByPixels(true);
  text.setUseSmallcoordDisplay(false);
  mxdraw.addMxEntity(text);

  // ③ worldDraw 内绘制（坑：自定义实体 worldDraw 里 text.worldDraw(pWorldDraw)——非 addMxEntity，不落库）
  //    真实：MxAuxiliaryLine.ts:90 if (pWorldDraw.getType() === McGiWorldDrawType.kWorldDraw) { text.worldDraw(pWorldDraw) }
  console.log("已添加 MxDbRect + MxDbText 显示对象");
}

export function setupMxdbDisplayRectText(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "MxDb 显示对象：MxDb";
  btn.onclick = () => {
    runMxdbDisplayRectText().catch((e) => console.error("[mxdb-display-rect-text]", e));
  };
  toolbar.appendChild(btn);
}