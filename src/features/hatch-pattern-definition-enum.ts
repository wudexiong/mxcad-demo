// src/features/hatch-pattern-definition-enum.ts — 功能模块：图案定义枚举：numPatternDefinitions + getPatternDefinitionAt(i)（angle/基点/偏移/划线）
// 知识点 id: hatch-pattern-definition-enum（agent 训练语料）｜ 生成: 2026-12-25T02:49:33.462Z｜ generatedBy: template
import { MxCpp, McDbHatch, McDb, MxCADUtility, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runHatchPatternDefinitionEnum() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建填充（坑：builderHatchFromPoint 生成闭合边界填充）
  const hatch = MxCADUtility.builderHatchFromPoint(new McGePoint3d(100, 50, 0));
  if (hatch) {
    // ② 添加图案定义（坑：实例方法，6 参 = angle/baseX/baseY/offsetX/offsetY/dashes）
    hatch.addPatternDefinition(45, 0, 0, 0, 0.25, [45, 0.17677695, 0, 0, 0.25, 0.125, -0.0625]);
    hatch.addPatternDefinition(30, 1, 1, 0.5, 0.125, [30, 0.1]);

    // ③ 枚举图案定义（坑：numPatternDefinitions 是 get 属性；getPatternDefinitionAt 直接取字段）
    const num = hatch.numPatternDefinitions;
    for (let i = 0; i < num; i++) {
      const pd = hatch.getPatternDefinitionAt(i);
      console.log(`定义${i}: 角度=${pd.angle} 基点=(${pd.baseX},${pd.baseY}) 偏移=(${pd.offsetX},${pd.offsetY}) 划线=${pd.aryDashes.length} 有效=${pd.ret}`);
    }

    // ④ 应用并绘制（坑：kCustomDefined + drawHatch）
    hatch.setPattern(McDb.HatchPatternType.kCustomDefined, "");
    mxcad.drawHatch(hatch, 10);
    mxcad.updateDisplay();
  }
}

export function setupHatchPatternDefinitionEnum(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "图案定义枚举：numPatt";
  btn.onclick = () => {
    runHatchPatternDefinitionEnum().catch((e) => console.error("[hatch-pattern-definition-enum]", e));
  };
  toolbar.appendChild(btn);
}