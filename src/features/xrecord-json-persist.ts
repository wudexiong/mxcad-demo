// src/features/xrecord-json-persist.ts — 功能模块：命名对象字典持久化：getNamedObjectsDictionary + McDbDictionary.addObject/getAt + Xrecord.setData
// 知识点 id: xrecord-json-persist（agent 训练语料）｜ 生成: 2026-12-25T03:02:56.196Z｜ generatedBy: template
import { MxCpp, McDbDictionary, McDbXrecord, MxCADResbuf } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runXrecordJsonPersist() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // 写（坑：getAt → isNull 判无 → addObject 建；resbuf 经 AddString 包装）
  function writeDbString(dictName: string, dataName: string, val: string): boolean {
    const dict = mxcad.getDatabase().getNamedObjectsDictionary();
    let idDict = dict.getAt(dictName);                      // 子字典 id
    if (idDict.isNull()) {                                   // 坑：isNull() 判空
      const newDict = new McDbDictionary();
      idDict = dict.addObject(dictName, newDict);            // 建子字典
    }
    const myDict = idDict.getMcDbDictionary();
    if (!myDict) return false;
    let recId = myDict.getAt(dataName);
    if (recId.isNull()) {
      const xrec = new McDbXrecord();
      recId = myDict.addObject(dataName, xrec);              // 建 Xrecord
    }
    const xrec = recId.getMcDbXrecord();
    if (!xrec) return false;
    const data = new MxCADResbuf();
    data.AddString(val, -10);                                // 坑：AddString(str, -10)
    return xrec.setData(data);
  }

  // 读（坑：getAt → getMcDbXrecord → getData().AtString(0).val）
  function readDbString(dictName: string, dataName: string): string {
    const dict = mxcad.getDatabase().getNamedObjectsDictionary();
    const idDict = dict.getAt(dictName);
    if (idDict.isNull()) return "";
    const myDict = idDict.getMcDbDictionary();
    if (!myDict) return "";
    const recId = myDict.getAt(dataName);
    if (recId.isNull()) return "";
    const xrec = recId.getMcDbXrecord();
    if (!xrec) return "";
    return xrec.getData().AtString(0).val;
  }

  writeDbString("AppData", "version", "1.2.3");
  console.log("读回:", readDbString("AppData", "version"));   // "1.2.3"
}

export function setupXrecordJsonPersist(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "命名对象字典持久化：getN";
  btn.onclick = () => {
    runXrecordJsonPersist().catch((e) => console.error("[xrecord-json-persist]", e));
  };
  toolbar.appendChild(btn);
}