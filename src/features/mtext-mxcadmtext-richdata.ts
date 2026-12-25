// src/features/mtext-mxcadmtext-richdata.ts — 功能模块：MxCADMText 富文本：data 段落/run + position/maxWidth/textBaseHeight/isWordWrap + drawEntity
// 知识点 id: mtext-mxcadmtext-richdata（agent 训练语料）｜ 生成: 2026-12-25T05:58:06.002Z｜ generatedBy: template
import { MxCADMText, MxCpp, McGePoint3d, McDb } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMtextMxcadmtextRichdata() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 富文本数据（坑：data 是 IMxEditorDescendant[]——paragraph 节点 + children(MarksStyleText 样式run)）
  const data: any[] = [
    {
      type: "paragraph",
      alignment: "center",
      lineHeightRatio: 1.2,
      children: [
        { text: "MxCADMText 富文本", fontSize: 5, bold: true, color: [255, 0, 0] },
        { text: " 第二段样式", fontSize: 4, italic: true },
      ],
    },
  ];

  // ② 创建多行文字（坑：new MxCADMText() 自定义实体 + data 赋富文本）
  const mtext = new MxCADMText();
  mtext.data = data;
  mtext.position = new McGePoint3d(0, 0, 0);
  mtext.textBaseHeight = 5;
  mtext.maxWidth = 100;
  mtext.maxHeight = 50;
  mtext.isWordWrap = true;
  mtext.angle = 0;
  mtext.lineHeightRatio = 1.2;
  mtext.textAlignment = McDb.AttachmentPoint.kTopLeft; // 1

  // ③ 绘制（坑：drawEntity 画富文本实体；textStyleId/layer/trueColor 可设样式）
  mxcad.drawEntity(mtext);
  mxcad.updateDisplay();
}

export function setupMtextMxcadmtextRichdata(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "MxCADMText 富文本";
  btn.onclick = () => {
    runMtextMxcadmtextRichdata().catch((e) => console.error("[mtext-mxcadmtext-richdata]", e));
  };
  toolbar.appendChild(btn);
}