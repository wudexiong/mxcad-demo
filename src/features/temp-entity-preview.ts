// src/features/temp-entity-preview.ts — 功能模块：临时实体预览（落实体 + 收尾 erase，交互式多段线绘制）
// 知识点 id: temp-entity-preview（agent 训练语料）｜ 生成: 2026-12-21T08:04:29.895Z｜ generatedBy: template
import { MxCADUiPrPoint, MxCpp, McDbPolyline } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTempEntityPreview() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const getPoint = new MxCADUiPrPoint();
  getPoint.setMessage("指定点");

  const tmpIds: McObjectId[] = [];          // 临时实体 id 收集
  let ent = new McDbPolyline();             // 落第一个临时实体
  tmpIds.push(mxcad.drawEntity(ent));

  while (true) {
    const pt = await getPoint.go();
    if (pt == null) break;                  // 右键/ESC 结束
    // 同一实体实例上累积顶点；McDbPolyline.addVertexAt（d.ts:5071）
    if (ent instanceof McDbPolyline) ent.addVertexAt(pt);
    // 实体已落库，属性变更需显式刷新
    mxcad.updateDisplay();
  }

  // 收尾：逐个 erase 全部临时实体（取消分支也要走这里）
  tmpIds.forEach((id) => id.erase());
  // 最终结果实体另走一次 drawEntity（或保留最后一个临时实体转正）
}

export function setupTempEntityPreview(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "临时实体预览（落实体 + 收";
  btn.onclick = () => {
    runTempEntityPreview().catch((e) => console.error("[temp-entity-preview]", e));
  };
  toolbar.appendChild(btn);
}