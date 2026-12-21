// src/features/worlddraw-preview-userdraw.ts — 功能模块：worldDraw 临时绘制预览（含 fake worldDraw 逃生通道）
// 知识点 id: worlddraw-preview-userdraw（agent 训练语料）｜ 生成: 2026-12-21T09:37:33.489Z｜ generatedBy: template
import { MxCADUiPrPoint, MxCoordConvert } from "mxcad";
import { MxCoordConvert } from "mxcad";
import { McEdGetPointWorldDrawObject } from "mxdraw";
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runWorlddrawPreviewUserdraw() {
  const getPoint = new MxCADUiPrPoint();
  getPoint.setUserDraw((pt, worldDraw) => {
    worldDraw.setColor(0xff0000);                    // 0xRRGGBB 整数（也收 hex 串 / THREE.Color）
    worldDraw.drawCircle(centerVec3, radius);        // 参数是 THREE.Vector3（文档坐标）
    worldDraw.drawLine(v3a, v3b, undefined, true);   // THREE.Vector3 参数
    worldDraw.drawMcDbLine(x1, y1, z1, x2, y2, z2);  // 6 个数字参数
    worldDraw.drawRect(pt1Vec3, pt2Vec3);            // 窗选矩形
    worldDraw.drawMcDbEntity(entity);                // 预览任意 CAD 实体（内部自转坐标）
    worldDraw.drawEntity(someThreeMesh);             // 裸 THREE.Object3D（半透明填充等自定义图形）
  });
  const pt = await getPoint.go();

  worldDraw.drawRect(MxCoordConvert.cad2doc1(pt1), MxCoordConvert.cad2doc1(pt2));  // 点形态
  MxCoordConvert.cad2doc2(x, y, z);   // xyz 形态
  pt.toVector3();                      // McGePoint3d → THREE.Vector3


  draw(anyPoint, {
    drawMcDbEntity: (e) => MxCpp.getCurrentMxCAD().drawEntity(e, true)
  } as McEdGetPointWorldDrawObject);
}

export function setupWorlddrawPreviewUserdraw(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "worldDraw 临时绘制";
  btn.onclick = () => {
    runWorlddrawPreviewUserdraw().catch((e) => console.error("[worlddraw-preview-userdraw]", e));
  };
  toolbar.appendChild(btn);
}