// src/features/font-shx-truetype-list-default.ts — 功能模块：字体管理：MxCpp.App.getShxFonts()/getShxBigFonts()/getTrueTypeFonts() + setDefaultShxFontFile
// 知识点 id: font-shx-truetype-list-default（agent 训练语料）｜ 生成: 2026-12-28T04:19:31.954Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runFontShxTruetypeListDefault() {

  // ① 字体列表（坑：getShxFonts()/getShxBigFonts() 返回 string[]；getTrueTypeFonts() 返回 {name,zhname,file}[]）
  //    真实：textStyle.ts:60-62 getShxFonts()/getShxBigFonts()/getTrueTypeFonts().map(({zhname,name})=>zhname||name)
  const shxFonts = MxCpp.App.getShxFonts() || [];
  const bigFonts = MxCpp.App.getShxBigFonts() || [];
  const ttfFonts = MxCpp.App.getTrueTypeFonts() || [];
  console.log("SHX 字体:", shxFonts.length, shxFonts.slice(0, 5));
  console.log("大字体:", bigFonts.length, bigFonts.slice(0, 5));
  console.log("TrueType:", ttfFonts.length, ttfFonts.slice(0, 3).map((f: any) => f.zhname || f.name));

  // ② 设置默认字体（坑：setDefaultShxFontFile(shxFile, bigShxFile) 两个参数；setDefaultTrueTypeFontFile(ttfFile) 一个）
  //    真实：CreateMxCAD.ts:216/219 setDefaultShxFontFile(defFont,defBigFont)/setDefaultTrueTypeFontFile(defTrueTypeFont)
  if (shxFonts[0]) MxCpp.App.setDefaultShxFontFile(shxFonts[0], bigFonts[0] || "");
  if (ttfFonts[0]) MxCpp.App.setDefaultTrueTypeFontFile(ttfFonts[0].name);
  console.log("默认字体已设置");
}

export function setupFontShxTruetypeListDefault(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "字体管理：MxCpp.App";
  btn.onclick = () => {
    runFontShxTruetypeListDefault().catch((e) => console.error("[font-shx-truetype-list-default]", e));
  };
  toolbar.appendChild(btn);
}