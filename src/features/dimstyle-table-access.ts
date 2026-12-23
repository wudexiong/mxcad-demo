// src/features/dimstyle-table-access.ts — 功能模块：标注样式表：McDbDimStyleTable getAllRecordId/get + getDimVarDouble(DIMTXT/DIMSCALE)
// 知识点 id: dimstyle-table-access（agent 训练语料）｜ 生成: 2026-12-23T07:04:21.691Z｜ generatedBy: template
import { MxCpp, McDbDimStyleTableRecord, McDbAlignedDimension, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDimstyleTableAccess() {

  const db = MxCpp.getCurrentMxCAD().getDatabase();

  // ① 取标注样式表 + 遍历（坑：getAllRecordId → getMcDbDimStyleTableRecord）
  const table = db.getDimStyleTable();
  table.getAllRecordId().forEach((id) => {
    const rec = id.getMcDbDimStyleTableRecord();
    if (!rec) return;
    console.log("样式:", rec.name);
  });

  // ② 按名查（坑：get 返回 McObjectId）
  const stdId = table.get("STANDARD", false);
  const stdRec = stdId.getMcDbDimStyleTableRecord();

  // ③ 读/写标注变量（坑：type 用数字码 DIMTXT=140/DIMSCALE=40/DIMASZ=41）
  const DIMTXT = 140, DIMSCALE = 40, DIMASZ = 41;
  const txtH = stdRec!.getDimVarDouble(DIMTXT);    // 标注字高
  stdRec!.setDimVarDouble(DIMTXT, 3.5);            // 改字高
  const scale = stdRec!.getDimVarDouble(DIMSCALE); // 全局比例

  // ④ 建新样式（坑：add(rec) 返回 McObjectId，isValid 判成功）
  if (!table.has("MY_DIM", false)) {
    const rec = new McDbDimStyleTableRecord();
    rec.name = "MY_DIM";
    rec.setDimVarDouble(DIMTXT, 2.5);
    rec.setDimVarDouble(DIMASZ, 2.5);
    const newId = table.add(rec);
    console.log("新样式 id 有效:", newId.isValid());
  }

  // ⑤ 当前样式挂到新标注（坑：getCurrentlyDimStyleId 读 → dimensionStyle 赋值）
  const curStyleId = db.getCurrentlyDimStyleId();
  const dim = new McDbAlignedDimension();
  dim.dimensionStyle = curStyleId; // 或 table.get("STANDARD")
}

export function setupDimstyleTableAccess(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "标注样式表：McDbDimS";
  btn.onclick = () => {
    runDimstyleTableAccess().catch((e) => console.error("[dimstyle-table-access]", e));
  };
  toolbar.appendChild(btn);
}