// src/features/crossingselect-window-select.ts — 功能模块：交叉窗口选择：MxCADSelectionSet.crossingSelect(x1,y1,x2,y2,过滤?) → 选中个数（与窗口相交即选中）
// 知识点 id: crossingselect-window-select（agent 训练语料）｜ 生成: 2026-12-22T07:20:51.300Z｜ generatedBy: template
import { MxCpp, MxCADSelectionSet, McDbCircle, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCrossingselectWindowSelect() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画实体（两个在窗口内，一个在外）
  mxcad.drawEntity(new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(50, 0, 0))); // 窗口内
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(100, 0, 0);
  circle.radius = 20; // 窗口内
  mxcad.drawEntity(circle);
  mxcad.drawEntity(new McDbLine(new McGePoint3d(300, 0, 0), new McGePoint3d(400, 0, 0))); // 窗口外
  mxcad.updateDisplay();

  // ② 交叉窗口选择（坑：crossingSelect(x1,y1,x2,y2,filter?) 返回选中个数；窗口与实体相交即选中）
  const ss = new MxCADSelectionSet();
  const count = ss.crossingSelect(0, -50, 200, 50); // 窗口 (0,-50)-(200,50)（CAD 世界坐标）
  MxFun.acutPrintf(`交叉窗口选中 ${count} 个，ids = ${ss.getIds().length}`);
}

export function setupCrossingselectWindowSelect(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "交叉窗口选择：MxCADSe";
  btn.onclick = () => {
    runCrossingselectWindowSelect().catch((e) => console.error("[crossingselect-window-select]", e));
  };
  toolbar.appendChild(btn);
}