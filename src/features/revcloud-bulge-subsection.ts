// src/features/revcloud-bulge-subsection.ts — 功能模块：REVCLOUD 云线：弧线段多段线（bulge=-0.45）+ 按弧长细分——不是折线边
// 知识点 id: revcloud-bulge-subsection（agent 训练语料）｜ 生成: 2026-12-22T03:34:56.698Z｜ generatedBy: template
import { MxCpp, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runRevcloudBulgeSubsection() {

  // —— 云线（REVCLOUD）：矩形云线。云线是弧线段（bulge），不是折线边 ——
  const mxcad = MxCpp.getCurrentMxCAD();

  // 段长计算：在 [min,max] 内二分求分段长度（使分段数*len 不超曲线长）
  function calculateSegmentLength(curveLength: number, minInterval: number, maxInterval: number) {
    let start = minInterval, end = maxInterval;
    while (end - start > 0.0001) {
      const mid = (start + end) / 2;
      const numSegments = Math.floor(curveLength / mid);
      if (numSegments * mid > curveLength || mid < minInterval) end = mid;
      else start = mid;
    }
    return curveLength / Math.floor(curveLength / start);
  }

  // 一条边按 [min,max] 弧长细分成顶点（每顶点后接一段 bulge 圆弧）
  function subsection(start: McGePoint3d, end: McGePoint3d, minArcLength: number, maxArcLength: number) {
    const length = start.distanceTo(end);
    const points: McGePoint3d[] = [];
    const segmentLength = calculateSegmentLength(length, minArcLength, maxArcLength);
    if (isNaN(segmentLength)) return points;
    const n = length / segmentLength;
    const vet = end.sub(start).normalize();
    for (let i = 0; i < n; i++) points.push(start.clone().addvec(vet.clone().mult(segmentLength * i)));
    return points;
  }

  // 矩形云线：四边各细分，每点 bulge=-0.45（负=顺时针，云朵朝外）
  const minArcLength = 40, maxArcLength = 80;
  const bulge = -0.45;
  const rect = [new McGePoint3d(0,0,0), new McGePoint3d(400,0,0), new McGePoint3d(400,200,0), new McGePoint3d(0,200,0)];
  const pl = new McDbPolyline();
  for (let i = 0; i < 4; i++) {
    const a = rect[i], b = rect[(i + 1) % 4];
    subsection(a, b, minArcLength, maxArcLength).forEach((pt) => pl.addVertexAt(pt, bulge));
  }
  pl.isClosed = true;
  mxcad.drawEntity(pl);
  mxcad.zoomAll();
}

export function setupRevcloudBulgeSubsection(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "REVCLOUD 云线：弧线";
  btn.onclick = () => {
    runRevcloudBulgeSubsection().catch((e) => console.error("[revcloud-bulge-subsection]", e));
  };
  toolbar.appendChild(btn);
}