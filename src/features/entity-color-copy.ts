// src/features/entity-color-copy.ts — 功能模块：实体颜色：trueColor/colorIndex + getColorValue + copyEntProps（随层/随块）
// 知识点 id: entity-color-copy（agent 训练语料）｜ 生成: 2026-12-24T01:37:50.677Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McCmColor, ColorIndexType, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runEntityColorCopy() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 实体颜色（坑：trueColor 真彩 / colorIndex 索引色，均实体级属性）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(100, 0, 0));
  pl.addVertexAt(new McGePoint3d(100, 80, 0));
  pl.isClosed = true;

  pl.trueColor = new McCmColor(0, 255, 0);   // 真彩 RGB 绿
  // 或索引色：pl.colorIndex = ColorIndexType.kRed;            // 红
  // 或随层：pl.colorIndex = ColorIndexType.kBylayer;          // 256
  // 或 McCmColor API：const c = new McCmColor(); c.setColorIndex(ColorIndexType.kBylayer); pl.trueColor = c;

  // ② 解析实际颜色（坑：getColorValue(layerId) 随层→图层色，返回字符串需 Number 转数值）
  const colorVal = pl.trueColor.getColorValue(pl.layerId);
  console.log("解析色:", colorVal, "→ 数值:", Number(colorVal));

  // ③ 复制属性到新实体（坑：copyEntProps 是手写函数，复制 9 项属性）
  function copyEntProps(target: McDbEntity, source: McDbEntity) {
    target.colorIndex = source.colorIndex;
    target.trueColor = source.trueColor;
    target.layer = source.layer;
    target.layerId = source.layerId;
    target.linetype = source.linetype;
    target.linetypeScale = source.linetypeScale;
    target.lineweight = source.lineweight;
    target.textStyle = source.textStyle;
  }
  const pl2 = new McDbPolyline();
  copyEntProps(pl2, pl);   // 继承颜色/图层/线型

  mxcad.drawEntity(pl);
  mxcad.drawEntity(pl2);
  mxcad.updateDisplay();
}

export function setupEntityColorCopy(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "实体颜色：trueColor";
  btn.onclick = () => {
    runEntityColorCopy().catch((e) => console.error("[entity-color-copy]", e));
  };
  toolbar.appendChild(btn);
}