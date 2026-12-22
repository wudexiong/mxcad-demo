// src/features/zoom-window-keyword.ts — 功能模块：视图缩放：zoomW 窗口 + 关键字 A/E/P/O 路由 + 上一个视图栈 + 对象包围盒
// 知识点 id: zoom-window-keyword（agent 训练语料）｜ 生成: 2026-12-22T06:01:39.950Z｜ generatedBy: template
import { MxCpp, MxCADUtility, McDbLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runZoomWindowKeyword() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画实体（缩放到它们）
  const l1 = new McDbLine();
  l1.startPoint = new McGePoint3d(-100, -100, 0);
  l1.endPoint = new McGePoint3d(100, 100, 0);
  const l1Id = mxcad.drawEntity(l1);           // drawEntity 返回 McObjectId
  mxcad.updateDisplay();

  // ② 范围缩放：zoomAll(true) 缩放到全部实体（坑：true = 重生成）
  mxcad.zoomAll(true);

  // ③ 窗口缩放：zoomW(两角点) 缩放到指定窗口（CAD 坐标）
  mxcad.zoomW(new McGePoint3d(-120, -120, 0), new McGePoint3d(120, 120, 0));

  // ④ 初始视图：zoomInitialStates()（mxdraw 的初始视图）
  mxcad.mxdraw.zoomInitialStates();

  // ⑤ 对象包围盒缩放：实体 id 数组 → getMcDbEntitysBoundingBox → zoomW(minPt, maxPt)
  const box = MxCADUtility.getMcDbEntitysBoundingBox([l1Id]);
  if (box) mxcad.zoomW(box.minPt, box.maxPt);   // box = { minPt, maxPt } | undefined
}

export function setupZoomWindowKeyword(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "视图缩放：zoomW 窗口 ";
  btn.onclick = () => {
    runZoomWindowKeyword().catch((e) => console.error("[zoom-window-keyword]", e));
  };
  toolbar.appendChild(btn);
}