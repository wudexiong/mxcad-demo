// src/features/tempmarkdraw-mark-highlight.ts — 功能模块：临时标记绘制：getTempMarkDraw() 返回 MxTempMarkDraw + drawLine/drawCircleMark/clear
// 知识点 id: tempmarkdraw-mark-highlight（agent 训练语料）｜ 生成: 2026-12-28T03:48:55.252Z｜ generatedBy: template
import { MxCpp, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTempmarkdrawMarkHighlight() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 临时标记绘制对象（坑：getTempMarkDraw() 返回 MxTempMarkDraw——不落库的标记层；与 getTempDraw 互补）
  //    真实：TextSearch.vue:67-68 mxcad.mxdraw.getTempMarkDraw().clear() → drawEntity(selectRectBox)
  const markDraw = mxcad.mxdraw.getTempMarkDraw();

  // ② 先清空（坑：clear() 清之前标记；每次绘制前调用避免叠加）
  markDraw.clear();

  // ③ 画线/圆标记（坑：drawLine/drawCircleMark 参数用 THREE.Vector3——McGePoint3d.toVector3()；iColor 是 0xRRGGBB）
  markDraw.drawCircleMark(new McGePoint3d(0, 0, 0).toVector3(), 50, 0x00FF00);       // 绿色圆标记
  markDraw.drawLine(
    new McGePoint3d(-100, -100, 0).toVector3(),
    new McGePoint3d(100, 100, 0).toVector3(),
    0xFF0000
  );
  console.log("临时标记已绘制");

  // ④ 坐标转换（坑：cadToSmallcoord(pt) 转小坐标 McGePoint3d；真实选区框 createRectBox(cadToSmallcoord(pt2), ...)）
  //    真实：TextSearch.vue:66 createRectBox(mxcad.cadToSmallcoord(pt2), mxcad.cadToSmallcoord(pt1), 0x00ff00)
  const smallPt = mxcad.cadToSmallcoord(new McGePoint3d(200, 100, 0));
  console.log("小坐标点:", smallPt);
}

export function setupTempmarkdrawMarkHighlight(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "临时标记绘制：getTemp";
  btn.onclick = () => {
    runTempmarkdrawMarkHighlight().catch((e) => console.error("[tempmarkdraw-mark-highlight]", e));
  };
  toolbar.appendChild(btn);
}