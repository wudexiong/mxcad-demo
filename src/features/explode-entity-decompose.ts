// src/features/explode-entity-decompose.ts — 功能模块：炸开实体：McDbEntity.explode() → MxCADResbuf（GetCount + AtObject 遍历子实体）+ erase 原实体
// 知识点 id: explode-entity-decompose（agent 训练语料）｜ 生成: 2026-12-22T07:11:09.415Z｜ generatedBy: template
import { MxCpp, McDbArc, McDbLine, McDbPolyline, McGePoint3d } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runExplodeEntityDecompose() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画多段线（含圆弧段 bulge）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(50, 0, 0));
  pl.addVertexAt(new McGePoint3d(100, 0, 0), 0.5); // 圆弧段
  mxcad.drawEntity(pl);
  mxcad.updateDisplay();

  // ② 炸开（坑：explode() 返回 MxCADResbuf，用 GetCount + AtObject 遍历，不是数组）
  const resbuf = pl.explode();
  let lines = 0, arcs = 0;
  for (let i = 0; i < resbuf.GetCount(); i++) {
    const { val } = resbuf.AtObject(i); // 坑：返回 { val, ret }，val 是 McDbObject | undefined
    if (val instanceof McDbLine) { lines++; mxcad.drawEntity(val); } // 子实体不自动入库，需画出来
    else if (val instanceof McDbArc) { arcs++; mxcad.drawEntity(val); }
  }
  pl.erase(); // 删原实体（炸开后保留子实体）
  mxcad.updateDisplay();
  MxFun.acutPrintf(`炸开: ${lines} 直线 + ${arcs} 圆弧`);
}

export function setupExplodeEntityDecompose(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "炸开实体：McDbEntit";
  btn.onclick = () => {
    runExplodeEntityDecompose().catch((e) => console.error("[explode-entity-decompose]", e));
  };
  toolbar.appendChild(btn);
}