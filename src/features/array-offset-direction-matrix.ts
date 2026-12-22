// src/features/array-offset-direction-matrix.ts — 功能模块：矩形阵列：锚点由偏移符号决定（正→min，负→max），旋转绕锚点不是原点
// 知识点 id: array-offset-direction-matrix（agent 训练语料）｜ 生成: 2026-12-22T03:48:32.209Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d, McGeVector3d, McGeMatrix3d, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runArrayOffsetDirectionMatrix() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画一个源实体（小方块）
  const src = new McDbPolyline();
  [[0, 0], [60, 0], [60, 40], [0, 40]].forEach(([x, y]) => src.addVertexAt(new McGePoint3d(x, y, 0)));
  src.isClosed = true;
  const srcId = mxcad.drawEntity(src);

  // ② 阵列参数
  const iRowNum = 3, iColNum = 4, dColOffset = 120, dRowOffset = 100, dAng = 15;

  // ③ 锚点由偏移符号决定：正偏移→锚在包围盒 min（阵列朝 + 方向生长）
  const ext = MxCADUtility.getMcDbEntitysBoundingBox([srcId]);
  const cenPt = new McGePoint3d(
    dColOffset > 0 ? ext.minPt.x : ext.maxPt.x,
    dRowOffset > 0 ? ext.minPt.y : ext.maxPt.y,
    0
  );
  // ④ 旋转绕锚点（不是原点）
  const matRot = new McGeMatrix3d().setToRotation(dAng * Math.PI / 180, McGeVector3d.kZAxis, cenPt);

  for (let i = 0; i < iRowNum; i++) {
    for (let j = 0; j < iColNum; j++) {
      if (i === 0 && j === 0) continue;   // 原实体不动
      // 偏移锚点 → 行偏移 + 列偏移 + 旋转，得到目标网格位
      const vecOffset = new McGePoint3d(cenPt.x, cenPt.y, 0);
      vecOffset.transformBy(new McGeMatrix3d().setToTranslation(new McGeVector3d(0, dRowOffset * i, 0)));
      vecOffset.transformBy(new McGeMatrix3d().setToTranslation(new McGeVector3d(dColOffset * j, 0, 0)));
      vecOffset.transformBy(matRot);
      const tmpMat = new McGeMatrix3d().setToTranslation(
        new McGeVector3d(vecOffset.x - cenPt.x, vecOffset.y - cenPt.y, 0)
      );
      const clone = mxcad.drawEntity(src).getMcDbEntity();   // 克隆一份（drawEntity 画副本）
      if (clone) clone.transformBy(tmpMat);
    }
  }
  mxcad.zoomAll();
}

export function setupArrayOffsetDirectionMatrix(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "矩形阵列：锚点由偏移符号决定";
  btn.onclick = () => {
    runArrayOffsetDirectionMatrix().catch((e) => console.error("[array-offset-direction-matrix]", e));
  };
  toolbar.appendChild(btn);
}