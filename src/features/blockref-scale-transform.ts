// src/features/blockref-scale-transform.ts — 功能模块：图块引用：McDbBlockReference scaleFactors/setScale + blockName + blockTransform（插入/缩放）
// 知识点 id: blockref-scale-transform（agent 训练语料）｜ 生成: 2026-12-22T09:44:27.179Z｜ generatedBy: template
import { MxCpp, McDbBlockReference, McGePoint3d, McGeVector3d, McGeMatrix3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runBlockrefScaleTransform() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const db = mxcad.getDatabase();

  // ① 取块表记录 id（坑：blockTableRecordId 是 McObjectId）
  const blkrecId = db.getBlockTable().get("MY_BLOCK"); // 或 add(new McDbBlockTableRecord())

  // ② 建引用 + 挂块记录 + 插入点
  const blkRef = new McDbBlockReference();
  blkRef.blockTableRecordId = blkrecId;
  blkRef.position = new McGePoint3d(100, 50, 0);

  // ③ 缩放（坑：setScale 统一、scaleFactors 三向）
  blkRef.setScale(2);                      // 统一放大 2 倍
  // 或逐向：blkRef.scaleFactors = new McGePoint3d(2, 1.5, 1);
  const uniform = blkRef.getScale();       // 统一缩放值（number）

  // ④ 旋转（坑：弧度；angleTo 返回弧度）
  blkRef.rotation = Math.PI / 4;           // 45°

  // ⑤ 变换矩阵（块引用的整体变换——配合 McGeMatrix3d）
  const mat = new McGeMatrix3d();
  // mat.setToTranslation(new McGeVector3d(10, 0, 0));
  blkRef.blockTransform = mat;             // 或读 blkRef.blockTransform

  // ⑥ 信息（list.ts Mx_List 实测）
  console.log("块名:", blkRef.blockName);            // 只读块名（string）
  console.log("X 比例因子:", blkRef.scaleFactors.x.toFixed(4));
  console.log("旋转角度:", blkRef.rotation.toFixed(0));

  mxcad.drawEntity(blkRef);
  mxcad.updateDisplay();
}

export function setupBlockrefScaleTransform(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "图块引用：McDbBlock";
  btn.onclick = () => {
    runBlockrefScaleTransform().catch((e) => console.error("[blockref-scale-transform]", e));
  };
  toolbar.appendChild(btn);
}