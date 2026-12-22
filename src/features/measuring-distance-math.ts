// src/features/measuring-distance-math.ts — 功能模块：距离测量：distanceTo 两点距 + atan2/asin 角度换算 + addVertexAt(bulge) 多段线总长
// 知识点 id: measuring-distance-math（agent 训练语料）｜ 生成: 2026-12-22T06:11:53.373Z｜ generatedBy: template
import { MxCpp, McDbLine, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMeasuringDistanceMath() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 两点距离 + 增量（DIST 核心：pt1.distanceTo(pt2)）
  const pt1 = new McGePoint3d(0, 0, 0);
  const pt2 = new McGePoint3d(30, 40, 0);
  const dist = pt1.distanceTo(pt2);                     // 两点距离 = √(dx²+dy²+dz²)
  const dx = pt2.x - pt1.x, dy = pt2.y - pt1.y, dz = pt2.z - pt1.z;

  // ② 角度换算（手算，非 API）：atan2 → XY 平面倾角；asin → 与 XY 平面夹角（度）
  const angleXY = Math.atan2(dy, dx) * 180 / Math.PI;   // XY 平面中的倾角
  const mag = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const angleZ = mag === 0 ? 0 : Math.asin(dz / mag) * 180 / Math.PI;  // 与 XY 平面的夹角

  // ③ 落一条线（两点距离可视化）
  const line = new McDbLine();
  line.startPoint = pt1; line.endPoint = pt2;
  mxcad.drawEntity(line);

  // ④ 多段线总长：addVertexAt(点, bulge) + getLength().val（连续点测总长，M 模式）
  const pl = new McDbPolyline();
  pl.addVertexAt(new McGePoint3d(0, 0, 0));
  pl.addVertexAt(new McGePoint3d(30, 40, 0));
  pl.addVertexAt(new McGePoint3d(60, 40, 0));
  mxcad.drawEntity(pl);
  const length = pl.getLength().val;                    // 坑：getLength() 返回 { val, ret }，不是 number
  mxcad.updateDisplay();
  console.log("dist", dist, "angleXY", angleXY, "angleZ", angleZ, "len", length);
}

export function setupMeasuringDistanceMath(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "距离测量：distanceT";
  btn.onclick = () => {
    runMeasuringDistanceMath().catch((e) => console.error("[measuring-distance-math]", e));
  };
  toolbar.appendChild(btn);
}