// src/features/rgb-to-aci-index.ts — 功能模块：RGB→ACI：MxCpp.App.mcedRGB2Index(r,g,b,就近匹配) 转颜色索引 + 实体 colorIndex 设色
// 知识点 id: rgb-to-aci-index（agent 训练语料）｜ 生成: 2026-12-25T04:19:55.259Z｜ generatedBy: template
import { MxCpp, McDbCircle, ColorIndexType } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runRgbToAciIndex() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① RGB→ACI 索引（坑：mcedRGB2Index 在 MxCpp.App 上，返回 0-255 ACI）
  const aci = MxCpp.App.mcedRGB2Index(255, 0, 0, true);
  console.log("RGB(255,0,0) → ACI:", aci); // 1（红色）

  // ② 严格匹配（坑：bAutoNearest=false 无精确匹配返回 -1）
  const exact = MxCpp.App.mcedRGB2Index(123, 45, 67, false);
  console.log("RGB(123,45,67) 精确 ACI:", exact); // 期望 -1（非标准色）

  // ③ 实体索引色（坑：ent.colorIndex 直接设 ACI，0=随块 256=随层）
  const circle = new McDbCircle(0, 0, 0, 10);
  circle.colorIndex = aci; // 1 = 红
  const id = mxcad.drawEntity(circle);

  // ④ 读回（坑：colorIndex get 返回 ACI 数值）
  const readback = id.getMcDbEntity()?.colorIndex;
  console.log("读回 colorIndex:", readback);

  // ⑤ 随层/随块（坑：ColorIndexType.kBylayer=256 / kByblock=0）
  const c2 = new McDbCircle(0, 30, 0, 10);
  c2.colorIndex = ColorIndexType.kBylayer; // 256 随层
  mxcad.drawEntity(c2);

  mxcad.updateDisplay();
}

export function setupRgbToAciIndex(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "RGB→ACI：MxCpp.";
  btn.onclick = () => {
    runRgbToAciIndex().catch((e) => console.error("[rgb-to-aci-index]", e));
  };
  toolbar.appendChild(btn);
}