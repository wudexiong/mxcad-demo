// src/features/text-glyph-width-oblique.ts — 功能模块：文字字形属性：McDbText widthFactor（宽度因子）+ oblique（倾斜角）读/写（弧度制）
// 知识点 id: text-glyph-width-oblique（agent 训练语料）｜ 生成: 2026-12-25T03:20:18.388Z｜ generatedBy: template
import { McDbText, McGePoint3d, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runTextGlyphWidthOblique() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // 弧度↔度（依赖无关；源码 useText.ts 用 THREE.MathUtils.radToDeg/degToRad，等价）
  const radToDeg = (rad: number) => (rad * 180) / Math.PI;
  const degToRad = (deg: number) => (deg * Math.PI) / 180;

  // ① 建单行文字（坑：new McDbText() 带 textString/插入点/高度）
  const text = new McDbText();
  text.textString = "MxCAD";
  text.position = new McGePoint3d(0, 0, 0);
  text.height = 5;
  mxcad.drawEntity(text);

  // ② 写字形属性（坑：widthFactor 无量纲；oblique/rotation 弧度制）
  text.widthFactor = 1.5;                    // 宽度因子（1.0 正常，1.5 拉宽）
  text.oblique = degToRad(15);               // 倾斜角（弧度！degToRad）
  text.rotation = degToRad(30);              // 旋转角（弧度！degToRad）

  // ③ 读回（坑：oblique/rotation 读的是弧度，显示需 radToDeg）
  console.log("宽度因子:", text.widthFactor);  // 1.5
  console.log("倾斜角(度):", radToDeg(text.oblique));   // 15
  console.log("旋转角(度):", radToDeg(text.rotation));  // 30

  mxcad.updateDisplay();
}

export function setupTextGlyphWidthOblique(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "文字字形属性：McDbTex";
  btn.onclick = () => {
    runTextGlyphWidthOblique().catch((e) => console.error("[text-glyph-width-oblique]", e));
  };
  toolbar.appendChild(btn);
}