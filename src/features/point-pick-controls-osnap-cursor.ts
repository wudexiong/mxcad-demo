// src/features/point-pick-controls-osnap-cursor.ts — 功能模块：MxCADUiPrPoint 拾取控制：setDisableOsnap/setDisableOrthoTrace/setCursorType
// 知识点 id: point-pick-controls-osnap-cursor（agent 训练语料）｜ 生成: 2026-12-25T06:30:44.247Z｜ generatedBy: template
import { MxCpp, MxCADUiPrPoint, McGePoint3d, McDbLine } from "mxcad";
import { MxCursorType, DynamicInputType } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPointPickControlsOsnapCursor() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 创建点拾取器（坑：MxCADUiPrPoint 是交互拾取；继承 MxCADUiPrBase）
  const getPoint = new MxCADUiPrPoint();

  // ② 坑：setDisableOsnap(true) 关对象捕捉（拾取时不吸附端点/中点/最近点）
  getPoint.setDisableOsnap(true);

  // ③ 坑：setDisableOrthoTrace(true) 关正交追踪（拾取时正交引导线）
  getPoint.setDisableOrthoTrace(true);

  // ④ 坑：setCursorType(MxCursorType.kCross) 设光标样式（kNormal=0/kRect=1/kCross=2，mxdraw 导出）
  getPoint.setCursorType(MxCursorType.kCross);
  console.log("光标类型:", getPoint.getCursorType()); // 2 (kCross)

  // ⑤ 坑：setDynamicInputType(DynamicInputType.kXYCoordInput) 动态输入（X,Y 坐标提示）
  getPoint.setDynamicInputType(DynamicInputType.kXYCoordInput);

  // ⑥ 交互拾取（坑：go() 等待用户点击；demo 按钮不自动点击，E2E 安全）
  getPoint.setMessage("\n指定点（交互拾取）:");
  const pt = await getPoint.go();
  if (!pt) return; // 用户取消/回车

  // ⑦ 拾取后画十字验证（拾取点）
  const cross1 = new McDbLine(new McGePoint3d(pt.x - 5, pt.y, 0), new McGePoint3d(pt.x + 5, pt.y, 0));
  const cross2 = new McDbLine(new McGePoint3d(pt.x, pt.y - 5, 0), new McGePoint3d(pt.x, pt.y + 5, 0));
  mxcad.drawEntity(cross1);
  mxcad.drawEntity(cross2);
  mxcad.updateDisplay();
}

export function setupPointPickControlsOsnapCursor(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "MxCADUiPrPoint";
  btn.onclick = () => {
    runPointPickControlsOsnapCursor().catch((e) => console.error("[point-pick-controls-osnap-cursor]", e));
  };
  toolbar.appendChild(btn);
}