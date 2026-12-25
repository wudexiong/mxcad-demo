// src/features/custom-worlddraw-highlight.ts — 功能模块：自定义实体 worldDraw：MxDbLine 子类覆写 worldDraw + drawCustomEntity 像素宽预览
// 知识点 id: custom-worlddraw-highlight（agent 训练语料）｜ 生成: 2026-12-25T04:44:12.965Z｜ generatedBy: template
import { MxCpp, MxCADUiPrPoint, McDbLine, McGePoint3d } from "mxcad";
import { MxDbLine, McGiWorldDraw } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCustomWorlddrawHighlight() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // 自定义实体：覆写 worldDraw（坑：MxDbLine 是 mxdraw 类，非 mxcad 实体）
  class MxHighlightLine extends MxDbLine {
    getTypeName(): string {
      return "MxHighlightLine";
    }
    worldDraw(pWorldDraw: McGiWorldDraw): void {
      pWorldDraw.setLineWidthByPixels(true); // 像素宽（不随缩放）
      pWorldDraw.setLineWidth(10);
      pWorldDraw.setColor(0xff6666);
      pWorldDraw.drawSelectLine(this.pt1, this.pt2);
    }
  }

  // ① 取点预览（坑：setUserDraw 回调里 pw.drawCustomEntity(自定义实体) 画临时图形）
  const getPoint = new MxCADUiPrPoint();
  getPoint.setMessage("点击放置高亮线起点");
  getPoint.setUserDraw((pt, pw) => {
    const line = new MxHighlightLine();
    line.pt1 = pt.toVector3();
    line.pt2 = new McGePoint3d(pt.x + 100, pt.y, pt.z).toVector3();
    pw.drawCustomEntity(line);
  });
  const pt = await getPoint.go();
  if (!pt) return;

  // ② 落真实实体（坑：自定义实体不落库，须另画 McDbLine 实体）
  mxcad.drawEntity(new McDbLine(new McGePoint3d(pt.x, pt.y, 0), new McGePoint3d(pt.x + 100, pt.y, 0)));
  mxcad.updateDisplay();
}

export function setupCustomWorlddrawHighlight(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "自定义实体 worldDra";
  btn.onclick = () => {
    runCustomWorlddrawHighlight().catch((e) => console.error("[custom-worlddraw-highlight]", e));
  };
  toolbar.appendChild(btn);
}