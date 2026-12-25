// src/features/tempdraw-mcobjecttempdraw-graphics.ts — 功能模块：McObjectTempDraw 临时绘制：getTempDraw + addTriangles/addLines/worldDrawMcDbEntitys + clear
// 知识点 id: tempdraw-mcobjecttempdraw-graphics（agent 训练语料）｜ 生成: 2026-12-25T06:36:04.377Z｜ generatedBy: template
import { MxCpp, McGePoint3d, McGePoint3dArray, McDbLine } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTempdrawMcobjecttempdrawGraphics() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 取临时绘制对象（坑：getTempDraw() 是主控对象方法，返回 McObjectTempDraw；不落库）
  const tempDraw = mxcad.getTempDraw();
  tempDraw.clearAll(); // 清除上次临时图形

  // ② 坑：setDrawColor(color) 设临时绘制颜色（0xRRGGBB，以实测为准）
  tempDraw.setDrawColor(0x00FF00);

  // ③ 坑：addTriangles(points) 添加临时填充三角形（McGePoint3dArray，逐点 append）
  const tri = new McGePoint3dArray();
  tri.append(new McGePoint3d(0, 0, 0));
  tri.append(new McGePoint3d(100, 0, 0));
  tri.append(new McGePoint3d(50, 80, 0));
  tempDraw.addTriangles(tri);

  // ④ 坑：addLines(points) 添加临时线条（成对点：每两点一条线）
  const lines = new McGePoint3dArray();
  lines.append(new McGePoint3d(-50, 0, 0));
  lines.append(new McGePoint3d(-50, 100, 0));
  lines.append(new McGePoint3d(-60, 50, 0));
  lines.append(new McGePoint3d(-40, 50, 0));
  tempDraw.addLines(lines);

  // ⑤ 坑：worldDrawMcDbEntitys(ent) 临时渲染实体（编辑预览；先 ready 后 worldDraw）
  const line = new McDbLine(new McGePoint3d(20, 100, 0), new McGePoint3d(120, 140, 0));
  tempDraw.readyMcDbEntitysWorldDraw();
  tempDraw.disableDepthTestMcDbEntitysDisplay(true); // 关深度测试（穿透显示）
  tempDraw.worldDrawMcDbEntitys(line);
  tempDraw.setDrawOrder(10, 20);

  // ⑥ 临时绘制不落库；updateDisplay 后可见（clear/clearAll 清除）
  mxcad.updateDisplay();
  console.log("临时绘制已显示（clearAll 清除）");
}

export function setupTempdrawMcobjecttempdrawGraphics(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "McObjectTempDr";
  btn.onclick = () => {
    runTempdrawMcobjecttempdrawGraphics().catch((e) => console.error("[tempdraw-mcobjecttempdraw-graphics]", e));
  };
  toolbar.appendChild(btn);
}