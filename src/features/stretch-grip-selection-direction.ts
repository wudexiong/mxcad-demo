// src/features/stretch-grip-selection-direction.ts — 功能模块：STRETCH 拉伸：仅右→左交叉窗按移动方向，左→右取反；只移窗内夹点（线中点/圆心不动）
// 知识点 id: stretch-grip-selection-direction（agent 训练语料）｜ 生成: 2026-12-22T03:55:42.597Z｜ generatedBy: template
import { MxCpp, McDbLine, McDbPolyline, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runStretchGripSelectionDirection() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画源实体：一条线 + 一个矩形多段线
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(300, 0, 0));
  mxcad.drawEntity(line);
  const rect = new McDbPolyline();
  [[0, 100], [200, 100], [200, 180], [0, 180]].forEach(([x, y]) => rect.addVertexAt(new McGePoint3d(x, y, 0)));
  rect.isClosed = true;
  mxcad.drawEntity(rect);

  // ② 拉伸参数：交叉窗（pt1 在右、pt2 在左 = 右→左，正确方向）+ 基点 + 位移
  const pt1 = new McGePoint3d(150, 60, 0), pt2 = new McGePoint3d(-50, -60, 0);
  const base = new McGePoint3d(0, 0, 0), mv = new McGePoint3d(0, 80, 0);

  // ③ 拉伸：仅右→左（pt1.x > pt2.x）按移动方向；否则取反（坑）
  function inBox(pt: McGePoint3d, c1: McGePoint3d, c2: McGePoint3d) {
    return pt.x >= Math.min(c1.x, c2.x) && pt.x <= Math.max(c1.x, c2.x) &&
           pt.y >= Math.min(c1.y, c2.y) && pt.y <= Math.max(c1.y, c2.y);
  }
  let vet = mv.sub(base);
  const isRightToLeft = pt1.x > pt2.x;
  if (!isRightToLeft) vet = vet.negate();   // 坑：非右→左拉伸方向取反

  [line, rect].forEach((ent) => {
    if (ent instanceof McDbPolyline) {
      // 多段线：逐顶点判断，窗内顶点移动（setPointAt）
      const num = ent.numVerts();
      for (let i = 0; i < num; i++) {
        const pt = ent.getPointAt(i).val;
        if (inBox(pt, pt1, pt2)) ent.setPointAt(i, pt.clone().addvec(vet));
      }
      return;
    }
    // 线/弧/圆：夹点判断，窗内夹点移动（moveGripPointsAt）
    const grips = ent.getGripPoints();
    grips.forEach((pt, index) => {
      if (ent instanceof McDbLine && index === 1) return;   // 线中点夹点不动
      if (inBox(pt, pt1, pt2)) ent.moveGripPointsAt(index, vet.x, vet.y, vet.z);
    });
  });
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupStretchGripSelectionDirection(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "STRETCH 拉伸：仅右→";
  btn.onclick = () => {
    runStretchGripSelectionDirection().catch((e) => console.error("[stretch-grip-selection-direction]", e));
  };
  toolbar.appendChild(btn);
}