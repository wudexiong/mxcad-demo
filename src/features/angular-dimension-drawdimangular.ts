// src/features/angular-dimension-drawdimangular.ts — 功能模块：角度标注：drawDimAngular(顶点, 两端点, 文本点) + IntersectWith 求交点
// 知识点 id: angular-dimension-drawdimangular（agent 训练语料）｜ 生成: 2026-12-22T05:30:30.816Z｜ generatedBy: template
import { MxCpp, McDb, McDbLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAngularDimensionDrawdimangular() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 画两条相交直线（构成一个角）
  const line1 = new McDbLine();
  line1.startPoint = new McGePoint3d(-100, -100, 0);
  line1.endPoint = new McGePoint3d(100, 100, 0);
  mxcad.drawEntity(line1);
  const line2 = new McDbLine();
  line2.startPoint = new McGePoint3d(-100, 100, 0);
  line2.endPoint = new McGePoint3d(100, -100, 0);
  mxcad.drawEntity(line2);

  // ② 求两直线交点（角顶点）—— IntersectWith 延伸相交（坑：kExtendBoth 求延伸交点）
  const intersects = line1.IntersectWith(line2, McDb.Intersect.kExtendBoth);
  if (intersects.isEmpty()) throw new Error("两直线不相交");
  const vertex = intersects.at(0);              // 交点 = 角顶点（McGePoint3d）

  // ③ 角度标注：drawDimAngular(顶点, 第一端点, 第二端点, 文本点) 8 参数
  mxcad.drawUseDefaultProperties = true;        // 用默认属性落图
  mxcad.drawDimAngular(vertex.x, vertex.y, 100, 100, 100, -100, 0, 120);  // (顶点X,顶点Y, 端点1X,端点1Y, 端点2X,端点2Y, 文本X,文本Y)
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupAngularDimensionDrawdimangular(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "角度标注：drawDimAn";
  btn.onclick = () => {
    runAngularDimensionDrawdimangular().catch((e) => console.error("[angular-dimension-drawdimangular]", e));
  };
  toolbar.appendChild(btn);
}