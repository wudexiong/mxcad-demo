// src/features/corner-pick-getcorner.ts — 功能模块：角点拾取：MxCADUtility.getCorner(提示) → {pt1,pt2,pt3,pt4} 求偏移 dx/dy
// 知识点 id: corner-pick-getcorner（agent 训练语料）｜ 生成: 2026-12-25T02:06:04.414Z｜ generatedBy: template
import { MxCpp, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCornerPickGetcorner() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 拾取对角（坑：getCorner 返回 {pt1,pt2,pt3,pt4} | null）
  const offset = await MxCADUtility.getCorner("输入偏移距离");
  if (!offset) return;                    // 取消

  // ② 求偏移（坑：pt2 - pt1 = 偏移向量，带符号）
  const dColOffset = offset.pt2.x - offset.pt1.x;   // 列偏移 dx
  const dRowOffset = offset.pt2.y - offset.pt1.y;   // 行偏移 dy

  console.log("列偏移:", dColOffset, "行偏移:", dRowOffset);

  // ③ 用偏移做阵列（Mx_Array 实测）
  const ids = await MxCADUtility.userSelect("选择阵列对象", null, undefined, true, true);
  const ext = MxCADUtility.getMcDbEntitysBoundingBox(ids);
  if (!ext) return;
  const basePt = dColOffset > 0 ? ext.minPt.x : ext.maxPt.x;  // 阵列基准
}

export function setupCornerPickGetcorner(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "角点拾取：MxCADUtil";
  btn.onclick = () => {
    runCornerPickGetcorner().catch((e) => console.error("[corner-pick-getcorner]", e));
  };
  toolbar.appendChild(btn);
}