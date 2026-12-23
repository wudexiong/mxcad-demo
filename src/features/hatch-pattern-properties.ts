// src/features/hatch-pattern-properties.ts — 功能模块：填充图案：McDbHatch setPattern/patternName + patternAngle/Scale/Double + addPatternDefinition
// 知识点 id: hatch-pattern-properties（agent 训练语料）｜ 生成: 2026-12-23T06:45:23.259Z｜ generatedBy: template
import { MxCpp, McDbHatch, McDb, MxCADUtility, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runHatchPatternProperties() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 从点生成闭合区域填充（坑：patternName/patternType 是方法，非属性）
  const hatch = MxCADUtility.builderHatchFromPoint(new McGePoint3d(100, 50, 0));
  if (hatch) {
    // ② 设图案（坑：setPattern(type, name)；type 用 HatchPatternType 枚举）
    hatch.setPattern(McDb.HatchPatternType.kPreDefined, "ANSI31"); // 或 kCustomDefined/kUserDefined
    hatch.patternAngle = Math.PI / 4;    // 45°（弧度）
    hatch.patternScale = 2;              // 比例
    hatch.patternDouble = false;         // 双向填充（布尔）

    // ③ 自定义图案（坑：addPatternDefinition(name, defString) + drawPatternDefinition = name）
    mxcad.addPatternDefinition("MyHatch1", "((45, 0,0, 0,0.125))"); // 45° 线，偏移 0,0.125
    mxcad.drawPatternDefinition = "MyHatch1";

    // ④ 绘制（坑：drawHatch(hatch, scale) 第二参再乘比例）
    mxcad.drawHatch(hatch, 10 * hatch.patternScale);

    // ⑤ 读回（list.ts Mx_List 实测）
    console.log("图案:", hatch.patternName(), "| type:", hatch.patternType());
    console.log("角度:", hatch.patternAngle, "比例:", hatch.patternScale, "双向:", hatch.patternDouble);
    mxcad.updateDisplay();
  }
}

export function setupHatchPatternProperties(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "填充图案：McDbHatch";
  btn.onclick = () => {
    runHatchPatternProperties().catch((e) => console.error("[hatch-pattern-properties]", e));
  };
  toolbar.appendChild(btn);
}