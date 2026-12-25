// src/features/database-wblock-clipboard.ts — 功能模块：数据库写块：McDbDatabase.wblock(目标库, 实体id) + insert(库) + saveAs/readFile 跨库复制
// 知识点 id: database-wblock-clipboard（agent 训练语料）｜ 生成: 2026-12-25T04:00:00.651Z｜ generatedBy: template
import { McDbCircle, McDbDatabase, McDbBlockReference, McGePoint3d, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDatabaseWblockClipboard() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画要复制的实体
  const id1 = mxcad.drawEntity(new McDbCircle(0, 0, 0, 10));
  const id2 = mxcad.drawEntity(new McDbCircle(50, 0, 0, 15));

  // ② 写块（坑：wblock(目标库, 实体id数组) 把实体写成块写入独立库）
  const writeDatabase = new McDbDatabase();
  const ok = mxcad.getDatabase().wblock(writeDatabase, [id1, id2]);
  console.log("写块:", ok);

  // ③ 保存/读取（坑：saveAs/readFile 走 WASM 文件系统）
  writeDatabase.saveAs("_mxcad_clipboard_file.mxweb");
  const readDatabase = new McDbDatabase();
  readDatabase.readFile("_mxcad_clipboard_file.mxweb");

  // ④ 插入（坑：insert(库, "") 返回块记录 id）
  const blkRecId = mxcad.getDatabase().insert(readDatabase, "");
  if (!blkRecId.isNull()) {
    // ⑤ 建块引用（坑：blockTableRecordId 指向块记录）
    const blkRef = new McDbBlockReference();
    blkRef.blockTableRecordId = blkRecId;
    blkRef.position = new McGePoint3d(0, 100, 0);
    mxcad.drawEntity(blkRef);
  }

  mxcad.updateDisplay();
}

export function setupDatabaseWblockClipboard(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "数据库写块：McDbData";
  btn.onclick = () => {
    runDatabaseWblockClipboard().catch((e) => console.error("[database-wblock-clipboard]", e));
  };
  toolbar.appendChild(btn);
}