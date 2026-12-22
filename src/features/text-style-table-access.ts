// src/features/text-style-table-access.ts — 功能模块：文字样式表：McDbTextStyleTable get/add + setFont 字体 + textStyleId 挂接
// 知识点 id: text-style-table-access（agent 训练语料）｜ 生成: 2026-12-22T09:49:08.495Z｜ generatedBy: template
import { MxCpp, McDbTextStyleTableRecord } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTextStyleTableAccess() {

  const db = MxCpp.getCurrentMxCAD().getDatabase();

  // ① 取文字样式表
  const table = db.getTextStyleTable();

  // ② 按名查（坑：返回 McObjectId，getMcDbTextStyleTableRecord 取记录）
  const existing = table.get("Standard", false); // 第二参 skipDeleted
  if (existing.isValid()) {
    const rec = existing.getMcDbTextStyleTableRecord();
    console.log(rec!.name, rec!.textSize, rec!.obliquingAngle, rec!.fileName);
  }

  // ③ 新建样式（坑：add(rec) 返回 McObjectId，用 isValid 判成功）
  if (!table.has("MY_STYLE", false)) {
    const rec = new McDbTextStyleTableRecord();
    rec.name = "MY_STYLE";
    rec.textSize = 2.5;
    rec.obliquingAngle = 0.2;             // 倾斜角（弧度）
    rec.fileName = "txt.shx";             // 主字体
    rec.bigFontFileName = "hztxt.shx";    // 大字体（中文）
    // 坑：setFont 五参（字体名/粗体/斜体/字符集/间距风格）
    const ok = rec.setFont("simsun.ttf", false, false, 0, 0);
    const styleId = table.add(rec);       // McObjectId
    if (styleId.isValid()) console.log("样式已建:", rec.name);
  }

  // ④ 挂接到文字（坑：textStyleId 是 McObjectId）
  const text = new (await import("mxcad")).McDbText();
  text.textStyleId = styleId;             // 或 db.getTextStyleTable().get("Standard")
  text.textStyle = "MY_STYLE";            // 字符串样式名也可设

  // ⑤ 设当前样式（画新文字的默认样式）
  db.setCurrentlyTextStyle("MY_STYLE");
}

export function setupTextStyleTableAccess(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文字样式表：McDbText";
  btn.onclick = () => {
    runTextStyleTableAccess().catch((e) => console.error("[text-style-table-access]", e));
  };
  toolbar.appendChild(btn);
}