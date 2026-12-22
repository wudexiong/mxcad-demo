// src/features/drafting-settings-sysvar-units.ts — 功能模块：系统变量读写：getSysVarLong/Double/Point + setSysVarLong/Double/Point2d + 屏幕相对值换算（viewCoordLong2Cad）
// 知识点 id: drafting-settings-sysvar-units（agent 训练语料）｜ 生成: 2026-12-22T04:43:17.650Z｜ generatedBy: template
import { MxCpp, McDbPoint, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDraftingSettingsSysvarUnits() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 读系统变量（按类型分 Long/Double/Point）
  const pdMode = mxcad.getSysVarLong("PDMODE");        // 点显示模式（整型）
  const osMode = mxcad.getSysVarLong("OSMODE");        // 对象捕捉模式位掩码（整型）
  const polArng = mxcad.getSysVarDouble("POLARANG");   // 极轴角（坑：单位是弧度）
  const polArngDeg = polArng * (180 / Math.PI);        // → 度
  const snapUnit = mxcad.getSysVarPoint("SNAPUNIT");   // 捕捉间距（二维点）

  // ② 写系统变量（类型对应：Long/Double/Point2d）
  mxcad.setSysVarLong("PDMODE", 3);                    // 点样式：十字
  mxcad.setSysVarLong("OSMODE", 0);                    // 关闭对象捕捉
  mxcad.setSysVarDouble("POLARANG", Math.PI / 6);      // 极轴 30°（弧度）
  mxcad.setSysVarPoint2d("SNAPUNIT", new McGePoint3d(10, 10, 0));  // 捕捉间距 10

  // ③ 屏幕相对尺寸：PDSIZE 相对屏幕 → 视口换算（像素 → CAD 单位）
  const pxSize = 5;                                    // 5 屏幕像素
  const cadSize = MxFun.viewCoordLong2Cad(pxSize);     // 坑：换算成 CAD 单位再存
  mxcad.setSysVarDouble("PDSIZE", cadSize);

  // ④ 画点（PDMODE/PDSIZE 决定显示样式）
  for (let i = 0; i < 5; i++) {
    const pt = new McDbPoint();
    pt.position = new McGePoint3d(i * 50, 0, 0);
    mxcad.drawEntity(pt);
  }
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupDraftingSettingsSysvarUnits(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "系统变量读写：getSysV";
  btn.onclick = () => {
    runDraftingSettingsSysvarUnits().catch((e) => console.error("[drafting-settings-sysvar-units]", e));
  };
  toolbar.appendChild(btn);
}