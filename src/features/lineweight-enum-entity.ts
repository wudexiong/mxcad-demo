// src/features/lineweight-enum-entity.ts — 功能模块：线宽：McDb.LineWeight 枚举反射 + entity.lineweight 读写（kLnWt050=50/kLnWtByLayer=-1）
// 知识点 id: lineweight-enum-entity（agent 训练语料）｜ 生成: 2026-12-25T04:57:56.406Z｜ generatedBy: template
import { MxCpp, McDbLine, McDb, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLineweightEnumEntity() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 线宽枚举反射（坑：Object.keys(McDb.LineWeight).filter(isNaN(Number(k))) 取名字键）
  const weights = Object.keys(McDb.LineWeight)
    .filter((k) => isNaN(Number(k)))
    .map((k) => ({ key: k, value: McDb.LineWeight[k as keyof typeof McDb.LineWeight] }));
  console.log("线宽项数:", weights.length); // 28

  // ② 特殊值（坑：kLnWtByLayer=-1 随层 / kLnWtByBlock=-2 随块 / kLnWtByLwDefault=-3 缺省）
  console.log("随层:", McDb.LineWeight.kLnWtByLayer, "随块:", McDb.LineWeight.kLnWtByBlock, "缺省:", McDb.LineWeight.kLnWtByLwDefault);

  // ③ 实体线宽（坑：entity.lineweight 是 0.01mm 原始值，50 = 0.50mm）
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0));
  line.lineweight = McDb.LineWeight.kLnWt050; // 50
  mxcad.drawEntity(line);
  console.log("线宽读回:", line.lineweight); // 50

  // ④ 显示名（坑：value/100 = 毫米，特判 -1/-2/-3）
  const name = (v: number) => (v === -1 ? "随层" : v === -2 ? "随块" : v === -3 ? "缺省" : (v / 100).toFixed(2) + "mm");
  console.log("kLnWt050 显示:", name(McDb.LineWeight.kLnWt050)); // 0.50mm

  mxcad.updateDisplay();
}

export function setupLineweightEnumEntity(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "线宽：McDb.LineWe";
  btn.onclick = () => {
    runLineweightEnumEntity().catch((e) => console.error("[lineweight-enum-entity]", e));
  };
  toolbar.appendChild(btn);
}