// src/features/curve-param-roundtrip.ts — 功能模块：曲线参数化：getParamAtPoint(pt) → getDistAtParam(param)（点→参数→弧长）+ getPointAtParam
// 知识点 id: curve-param-roundtrip（agent 训练语料）｜ 生成: 2026-12-25T02:57:10.878Z｜ generatedBy: template
import { McDbPolyline, McGePoint3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurveParamRoundtrip() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建带弧段的多段线（坑：bulge 非 0 是弧段）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(50, 0, 0));
  pl.addVertexAt(new McGePoint3d(50, 50, 0), 0.5);  // 第 2 段是弧段
  mxcad.drawEntity(pl);

  // ② 点→参数→弧长（坑：都返回 {val, ret}，取 .val）
  const pt = new McGePoint3d(50, 0, 0);            // 折点
  const param = pl.getParamAtPoint(pt).val;
  const dist = pl.getDistAtParam(param).val;
  MxFun.acutPrintf(`参数=${param} 弧长=${dist}`);

  // ③ 参数→点（反向）
  const pt2 = pl.getPointAtParam(param).val;
  MxFun.acutPrintf(`反向点=(${pt2.x},${pt2.y})`);

  // ④ 弧段长（坑：|endDist - startDist| 是段长）
  const endParam = pl.getParamAtPoint(new McGePoint3d(50, 50, 0)).val;
  const segLen = Math.abs(pl.getDistAtParam(endParam).val - dist);
  MxFun.acutPrintf(`弧段长=${segLen}`);

  mxcad.updateDisplay();
}

export function setupCurveParamRoundtrip(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "曲线参数化：getParam";
  btn.onclick = () => {
    runCurveParamRoundtrip().catch((e) => console.error("[curve-param-roundtrip]", e));
  };
  toolbar.appendChild(btn);
}