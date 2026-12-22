// src/features/savefile-database-serialize.ts — 功能模块：文件保存：mxcad.saveFile 序列化绘制数据库 → 文件数据回调（data.buffer），isDownland=false 不触发下载
// 知识点 id: savefile-database-serialize（agent 训练语料）｜ 生成: 2026-12-22T06:50:54.044Z｜ generatedBy: template
import { MxCpp, McDbLine, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runSavefileDatabaseSerialize() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画实体（保存内容）
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 50, 0));
  mxcad.drawEntity(line);
  mxcad.updateDisplay();

  // ② 文件名：优先当前文件名，无则拼 .mxweb 后缀
  let filename = mxcad.getCurrentOriginaFileName();
  if (filename.length === 0) filename = "temp_empty.mxweb";
  else if (filename.indexOf(".") === -1) filename += ".mxweb";

  // ③ 序列化绘制数据库 → 文件数据（坑：回调 data 是 TypedArray，用 data.buffer / data.byteLength）
  const isSave = mxcad.saveFile(filename, (data) => {
    // data.buffer = ArrayBuffer（字节），可 new Blob([data.buffer], {type:"application/octet-stream"}) 下载
    const size = (data && (data.byteLength || (data.buffer && data.buffer.byteLength))) || 0;
    MxFun.acutPrintf(`已序列化 ${size} 字节 → ${filename}`);
  }, false, false); // 坑：isDownland=false 不触发下载；isShowSaveFileDialog=false 不弹另存为
  if (!isSave) MxFun.acutPrintf("保存失败");
}

export function setupSavefileDatabaseSerialize(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文件保存：mxcad.sav";
  btn.onclick = () => {
    runSavefileDatabaseSerialize().catch((e) => console.error("[savefile-database-serialize]", e));
  };
  toolbar.appendChild(btn);
}