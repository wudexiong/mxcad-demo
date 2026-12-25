// src/features/dimvar-int-string-id.ts — 功能模块：标注变量分类读写：getDimVarInt/getDimVarString/getDimVarObjectId（DIMDEC/DIMPOST/DIMTXSTY）
// 知识点 id: dimvar-int-string-id（agent 训练语料）｜ 生成: 2026-12-25T04:34:33.770Z｜ generatedBy: template
import { MxCpp, McDbAlignedDimension, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDimvarIntStringId() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 取当前标注样式记录（坑：getCurrentlyDimStyleId().getMcDbDimStyleTableRecord()）
  const rec = mxcad.getDatabase().getCurrentlyDimStyleId().getMcDbDimStyleTableRecord();
  if (!rec) throw new Error("无当前标注样式记录");

  // ② 整型变量（坑：getDimVarInt/setDimVarInt；DIMDEC=271 主单位小数位数）
  console.log("DIMDEC 原值:", rec.getDimVarInt(271));
  rec.setDimVarInt(271, 2); // 设 2 位小数

  // ③ 字符串变量（坑：getDimVarString/setDimVarString；DIMPOST=3 测量值前后缀）
  console.log("DIMPOST 原值:", JSON.stringify(rec.getDimVarString(3)));
  rec.setDimVarString(3, "mm");

  // ④ 对象ID变量（坑：getDimVarObjectId；DIMTXSTY=340 文字样式，isValid() 判空）
  const txstyId = rec.getDimVarObjectId(340);
  console.log("DIMTXSTY 有效:", txstyId.isValid());

  // ⑤ 画对齐标注应用样式（坑：xLine1Point/xLine2Point/dimLinePoint 是 McGePoint3d）
  const dim = new McDbAlignedDimension();
  dim.xLine1Point = new McGePoint3d(0, 0, 0);
  dim.xLine2Point = new McGePoint3d(50, 0, 0);
  dim.dimLinePoint = new McGePoint3d(25, 20, 0);
  mxcad.drawEntity(dim);

  // ⑥ 读回（坑：setDimVarInt 在记录上返回 boolean）
  console.log("DIMDEC 读回:", rec.getDimVarInt(271));

  mxcad.updateDisplay();
}

export function setupDimvarIntStringId(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "标注变量分类读写：getDi";
  btn.onclick = () => {
    runDimvarIntStringId().catch((e) => console.error("[dimvar-int-string-id]", e));
  };
  toolbar.appendChild(btn);
}