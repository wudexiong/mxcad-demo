// src/features/dimstyle-current-clone-crud.ts — 功能模块：标注样式管理：setCurrentlyDimStyleId 设当前 + clone 克隆建样式 + erase/rename
// 知识点 id: dimstyle-current-clone-crud（agent 训练语料）｜ 生成: 2026-12-25T05:06:50.076Z｜ generatedBy: template
import { MxCpp, McDbDimStyleTableRecord } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDimstyleCurrentCloneCrud() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();

  // ① 取标注样式表（坑：getDimStyleTable() 得 McDbDimStyleTable）
  const dimStyleTable = db.getDimStyleTable();

  // ② 设当前样式（坑：setCurrentlyDimStyleId(dimStyleTable.get(name)) 按名取 id，不直接传名字）
  const stdId = dimStyleTable.get("Standard");
  if (stdId && stdId.isValid()) {
    db.setCurrentlyDimStyleId(stdId); // 设为当前标注样式
    console.log("当前样式:", db.getCurrentlyDimStyleId().isValid()); // true
  }

  // ③ 克隆建样式（坑：extentsRecord.clone() as McDbDimStyleTableRecord —— clone 返回 McDbObject|null 须断言）
  const baseRec = db.getCurrentlyDimStyleId().getMcDbDimStyleTableRecord();
  let newRecord = new McDbDimStyleTableRecord();
  if (baseRec) {
    newRecord = baseRec.clone() as McDbDimStyleTableRecord; // 浅克隆，属性全复制
  }
  newRecord.name = "MyDimStyle"; // 设名
  dimStyleTable.add(newRecord); // 注册到表
  console.log("新样式存在:", dimStyleTable.has("MyDimStyle")); // true

  // ④ 激活新样式（坑：add 后再 setCurrentlyDimStyleId 才生效）
  db.setCurrentlyDimStyleId(dimStyleTable.get("MyDimStyle"));

  // ⑤ 重命名（坑：record.name = name 后 get(name) 回取新 id 判 isValid）
  const rec = dimStyleTable.get("MyDimStyle")?.getMcDbDimStyleTableRecord();
  if (rec) {
    rec.name = "RenamedDimStyle";
    const newId = dimStyleTable.get("RenamedDimStyle");
    console.log("重命名有效:", newId.isValid());
  }

  // ⑥ 删除（坑：当前样式不可删；erase() 删除记录）
  const delId = dimStyleTable.get("RenamedDimStyle");
  const delRec = delId?.getMcDbDimStyleTableRecord();
  if (delRec && !delRec.isNull()) {
    delRec.erase();
    console.log("已删除:", !dimStyleTable.has("RenamedDimStyle"));
  }

  mxcad.updateDisplay();
}

export function setupDimstyleCurrentCloneCrud(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "标注样式管理：setCurr";
  btn.onclick = () => {
    runDimstyleCurrentCloneCrud().catch((e) => console.error("[dimstyle-current-clone-crud]", e));
  };
  toolbar.appendChild(btn);
}