// src/features/mtext-rich-text-contents.ts — 功能模块：多行文字富文本：McDbMText.contents 控制码 + getTextString（\\P 换行/\\f 字体/\\H 高/\\C 色）
// 知识点 id: mtext-rich-text-contents（agent 训练语料）｜ 生成: 2026-12-22T09:53:25.327Z｜ generatedBy: template
import { MxCpp, McDbMText, McGePoint3d, McDb } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMtextRichTextContents() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建多行文字（坑：contents 是带控制码的字符串）
  const mText = new McDbMText();
  mText.location = new McGePoint3d(100, 50, 0);
  mText.textHeight = 2.5;
  mText.width = 60;                       // 文字框宽（自动换行）
  mText.attachment = McDb.AttachmentPoint.kTopLeft;  // 附着点

  // ② 富文本内容（坑：\P 换行、\H 倍数带 x、\C 索引色、\f 字体带管道分隔、\c 真彩十进制）
  mText.contents =
    "\\fSimSun|b1|i0|c134|p49;" +          // 字体：宋体 粗体
    "\\H1.5x;\\C1;" +                      // 字高 1.5 倍 + 索引色 1(红)
    "第一行" +
    "\\P" +                                // 换行（\r|\n 必须转 \P）
    "第二行\\L下划线\\O上划线\\K删除线";

  // ③ 纯文本（坑：getTextString 去控制码）
  const plain = mText.getTextString();     // "第一行第二行下划线上划线删除线"

  // ④ 重算显示（改 contents 后调用）
  mText.reCompute();

  console.log("内容:", mText.contents);      // 原始富文本
  console.log("纯文本:", plain);             // 去控制码
  console.log("字高:", mText.textHeight, "附着:", mText.attachment);

  mxcad.drawEntity(mText);
  mxcad.updateDisplay();
}

export function setupMtextRichTextContents(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "多行文字富文本：McDbMT";
  btn.onclick = () => {
    runMtextRichTextContents().catch((e) => console.error("[mtext-rich-text-contents]", e));
  };
  toolbar.appendChild(btn);
}