// src/features/db-current-linetype-lineweight.ts — 功能模块：当前线型/线宽：setCurrentlyLineTypeName/setCurrentlyLineWeight + setCurrentlyLineTypeScale 读写
// 知识点 id: db-current-linetype-lineweight（agent 训练语料）｜ 生成: 2026-12-25T06:08:00.912Z｜ generatedBy: template
import { MxCpp, McDb, McDbLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDbCurrentLinetypeLineweight() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();

  // ① 取一个真实线型名（坑：默认库含 ByLayer/ByBlock/Continuous；遍历表取非 ByLayer/ByBlock）
  let ltName = "Continuous";
  for (const id of db.getLinetypeTable().getAllRecordId()) {
    const rec = id.getMcDbLinetypeTableRecord();
    if (rec && rec.name !== "ByLayer" && rec.name !== "ByBlock") {
      ltName = rec.name;
      break;
    }
  }
  console.log("取线型:", ltName);

  // ② 设当前线型（坑：setCurrentlyLineTypeName(name) 按名设，返回 void）
  db.setCurrentlyLineTypeName(ltName);
  console.log("当前线型:", db.getCurrentlyLineTypeName()); // 读回

  // ③ 设当前线型比例（坑：setCurrentlyLineTypeScale(val) 返回设后值）
  db.setCurrentlyLineTypeScale(2.0);
  console.log("当前线型比例:", db.getCurrentlyLineTypeScale()); // 2

  // ④ 设当前线宽（坑：setCurrentlyLineWeight(McDb.LineWeight)，0.01mm 值，kLnWt050=50）
  db.setCurrentlyLineWeight(McDb.LineWeight.kLnWt050);
  console.log("当前线宽:", db.getCurrentlyLineWeight()); // 50

  // ⑤ 画实体验证（坑：新实体用当前绘图状态；可显式 line.lineType = ltName）
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0));
  line.lineType = ltName;
  mxcad.drawEntity(line);
  mxcad.updateDisplay();
}

export function setupDbCurrentLinetypeLineweight(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "当前线型/线宽：setCur";
  btn.onclick = () => {
    runDbCurrentLinetypeLineweight().catch((e) => console.error("[db-current-linetype-lineweight]", e));
  };
  toolbar.appendChild(btn);
}