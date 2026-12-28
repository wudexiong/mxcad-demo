// src/features/plot-print-mxcadprintparam-save.ts — 功能模块：打印/出图：MxCADPrintParam 打印参数 + getCurrentOpenFileMd5 + saveFileToUrl/saveFile + getViewAngle
// 知识点 id: plot-print-mxcadprintparam-save（agent 训练语料）｜ 生成: 2026-12-28T02:04:51.835Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPlotPrintMxcadprintparamSave() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 当前打开文件 MD5（坑：getCurrentOpenFileMd5() 打印参数 open_file_md5 用；也做文件脏检测）
  const md5 = mxcad.getCurrentOpenFileMd5();
  console.log("当前文件 MD5:", md5);

  // ② 当前视图角（坑：getViewAngle() 返回弧度；打印参数 view_angle 用它）
  const viewAngle = mxcad.mxdraw.getViewAngle();
  console.log("视图角(rad):", viewAngle);

  // ③ 打印参数（坑：MxCADPrintParam——width/height 是 mm 字符串；bd_pt* 打印边界；colorPolicy 字面量）
  //    真实：Plot.ts:33 param = { width, height, roate_angle, view_angle: mxdraw.getViewAngle(),
  //           bd_pt1_x, bd_pt1_y, bd_pt2_x, bd_pt2_y, open_file_md5, colorPolicy: "mono" }
  const param: any = {
    width: "297",
    height: "210",
    roate_angle: 0,
    view_angle: viewAngle,
    bd_pt1_x: "0",
    bd_pt1_y: "0",
    bd_pt2_x: "297",
    bd_pt2_y: "210",
    colorPolicy: "mono",
    open_file_md5: md5,
  };

  // ④ 坑：仅非模型空间（图纸/布局）才设 layout_name/create_clip_block
  //    真实：usePrint.ts:423 if (!mxcad.database.isCurrentModelSpace) {
  //            param["layout_name"] = mxcad.getCurrentLayout(); param["create_clip_block"] = false }
  console.log("打印参数:", param);

  // ⑤ 打印（坑：saveFile 回调拿 data(Blob)→print；saveFileToUrl 需服务器 URL 服务端转 PDF）
  //    真实：usePrint.ts:473 const callback = getPrintCallback();
  //          mxcad.saveFile(void 0, async (data) => { const blob = new Blob([data]); const filePath = await callback(blob, param) ... }, false)
  //    或 Plot.ts:64 mxcad.saveFileToUrl(printPdfUrl, (iResult, sserverResult) => { ... })
}

export function setupPlotPrintMxcadprintparamSave(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "打印/出图：MxCADPri";
  btn.onclick = () => {
    runPlotPrintMxcadprintparamSave().catch((e) => console.error("[plot-print-mxcadprintparam-save]", e));
  };
  toolbar.appendChild(btn);
}