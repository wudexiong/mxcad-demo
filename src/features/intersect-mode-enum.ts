// src/features/intersect-mode-enum.ts — 功能模块：求交模式：IntersectWith(entity, McDb.Intersect) 返回 McGePoint3dArray（不延伸 vs 延伸）
// 知识点 id: intersect-mode-enum（agent 训练语料）｜ 生成: 2026-12-25T03:35:29.788Z｜ generatedBy: template
import { McDbLine, McGePoint3d, McDb, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runIntersectModeEnum() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 相交的两条线（交叉，交点在线段上）
  const l1 = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(50, 50, 0));
  const l2 = new McDbLine(new McGePoint3d(0, 50, 0), new McGePoint3d(50, 0, 0));
  mxcad.drawEntity(l1);
  mxcad.drawEntity(l2);

  // ② kOnBothOperands：交点须在两实体上（都不延伸）→ 有实际交叉点
  const pts = l1.IntersectWith(l2, McDb.Intersect.kOnBothOperands);
  console.log("交叉线交点:", pts.isEmpty() ? "无" : `(${pts.at(0).x},${pts.at(0).y})`);

  // ③ 不相交的两段线（延长才交于 (20,20)，但 l3 段不达 x=20）
  const l3 = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(10, 10, 0));
  const l4 = new McDbLine(new McGePoint3d(20, 0, 0), new McGePoint3d(20, 30, 0));
  mxcad.drawEntity(l3);
  mxcad.drawEntity(l4);

  // 坑：kOnBothOperands 无交点（l3 段不到 (20,20)）→ isEmpty 真
  const ptsA = l3.IntersectWith(l4, McDb.Intersect.kOnBothOperands);
  console.log("kOnBothOperands 延交:", ptsA.isEmpty() ? "无" : `(${ptsA.at(0).x},${ptsA.at(0).y})`);

  // 坑：kExtendBoth 延出虚拟交点 (20,20)
  const ptsB = l3.IntersectWith(l4, McDb.Intersect.kExtendBoth);
  console.log("kExtendBoth 延交:", ptsB.isEmpty() ? "无" : `(${ptsB.at(0).x},${ptsB.at(0).y})`);

  mxcad.updateDisplay();
}

export function setupIntersectModeEnum(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "求交模式：Intersect";
  btn.onclick = () => {
    runIntersectModeEnum().catch((e) => console.error("[intersect-mode-enum]", e));
  };
  toolbar.appendChild(btn);
}