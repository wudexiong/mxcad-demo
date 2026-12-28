// src/features/view3d-pointpick-transform.ts — 功能模块：3D 视图拾取点：MxCADUiPrPointTransform(getMxCADViewSpinMatrix()) + clearLastInputPoint + setUserDraw 预览
// 知识点 id: view3d-pointpick-transform（agent 训练语料）｜ 生成: 2026-12-28T03:04:41.733Z｜ generatedBy: template
import { MxCpp, MxCADUiPrPointTransform } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runView3dPointpickTransform() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 视图旋转矩阵（坑：getMxCADViewSpinMatrix() → McGeMatrix3d——3D 视图变换矩阵）
  //    真实：usePrint.ts:188 const getPoint = new MxCADUiPrPointTransform(MxCpp.getCurrentMxCAD().getMxCADViewSpinMatrix())
  const mat = mxcad.getMxCADViewSpinMatrix();
  console.log("视图旋转矩阵:", mat);

  // ② 3D 视图拾取点（坑：MxCADUiPrPointTransform(mat) 构造传矩阵；继承 MxCADUiPrPoint——setMessage/setDisableOrthoTrace/clearLastInputPoint/setUserDraw/go/value）
  //    真实：usePrint.ts:188-200 getPoint.clearLastInputPoint(); getPoint.setMessage("\n指定输出范围第一点:");
  //          getPoint.setDisableOrthoTrace(true); let pt1 = await getPoint.go();
  //          getPoint.setUserDraw((currentPoint, worldDraw) => { worldDraw.setColor(0xFF0000); let pl = new McDbPolyline(); ... })
  const getPoint = new MxCADUiPrPointTransform(mat);
  getPoint.clearLastInputPoint();
  getPoint.setMessage("\n指定输出范围第一点:");
  getPoint.setDisableOrthoTrace(true);
  const pt1 = await getPoint.go();
  if (!pt1) { console.log("取消"); return; }

  // ③ 第二点 + 动态预览（坑：setUserDraw 里 worldDraw.drawRect/drawLine 预览，勿落库）
  getPoint.setMessage("\n指定输出范围第二点:");
  getPoint.setUserDraw((currentPoint, worldDraw) => {
    worldDraw.setColor(0xFF0000);
    worldDraw.drawRect(pt1.toVector3(), currentPoint.toVector3());   // 预览矩形
  });
  const pt2 = await getPoint.go();
  if (pt2) console.log("输出范围:", pt1, "→", pt2, "| value:", getPoint.value());
}

export function setupView3dPointpickTransform(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "3D 视图拾取点：MxCAD";
  btn.onclick = () => {
    runView3dPointpickTransform().catch((e) => console.error("[view3d-pointpick-transform]", e));
  };
  toolbar.appendChild(btn);
}