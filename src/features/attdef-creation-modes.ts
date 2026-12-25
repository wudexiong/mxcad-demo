// src/features/attdef-creation-modes.ts — 功能模块：块属性定义：McDbAttributeDefinition tag/prompt + isConstant/isVerifiable/isPreset/isInvisible
// 知识点 id: attdef-creation-modes（agent 训练语料）｜ 生成: 2026-12-25T03:54:36.039Z｜ generatedBy: template
import { McDbAttributeDefinition, McGePoint3d, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAttdefCreationModes() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const degToRad = (deg: number) => (deg * Math.PI) / 180;

  // ① 建属性定义（坑：McDbAttributeDefinition extends McDbText）
  const attrDef = new McDbAttributeDefinition();

  // ② 标记/提示/默认值（坑：tag/prompt 是属性定义特有；textString 是默认值）
  attrDef.tag = "NAME";
  attrDef.prompt = "输入名称";
  attrDef.textString = "MxCAD";

  // ③ 模式标志（坑：isConstant/isVerifiable/isPreset/isInvisible 布尔）
  attrDef.isVerifiable = true;   // 可验证
  attrDef.isConstant = false;
  attrDef.isPreset = false;
  attrDef.isInvisible = false;

  // ④ 文字属性（坑：继承 McDbText；rotation/oblique 弧度制）
  attrDef.textStyle = "Standard";
  attrDef.height = 3.5;
  attrDef.widthFactor = 1.0;
  attrDef.rotation = degToRad(0);
  attrDef.oblique = degToRad(0);

  // ⑤ 定位（坑：position 与 alignmentPoint 同设）
  const pt = new McGePoint3d(0, 0, 0);
  attrDef.position = pt;
  attrDef.alignmentPoint = pt;
  mxcad.drawEntity(attrDef);

  // ⑥ 读回（坑：直接读属性）
  console.log(`tag=${attrDef.tag} prompt=${attrDef.prompt} 常量=${attrDef.isConstant} 可验证=${attrDef.isVerifiable}`);

  mxcad.updateDisplay();
}

export function setupAttdefCreationModes(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "块属性定义：McDbAttr";
  btn.onclick = () => {
    runAttdefCreationModes().catch((e) => console.error("[attdef-creation-modes]", e));
  };
  toolbar.appendChild(btn);
}