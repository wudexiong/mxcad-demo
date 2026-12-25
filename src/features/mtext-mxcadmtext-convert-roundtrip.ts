// src/features/mtext-mxcadmtext-convert-roundtrip.ts — 功能模块：MxCADMText 双向转换：fromMText(McDbMText→) / toMText(→回写，可拆分多实体)
// 知识点 id: mtext-mxcadmtext-convert-roundtrip（agent 训练语料）｜ 生成: 2026-12-25T06:17:36.245Z｜ generatedBy: template
import { MxCpp, McDbMText, MxCADMText, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMtextMxcadmtextConvertRoundtrip() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 建原生多行文字（McDbMText 内建实体，坑：contents 带控制码 \P \L \O）
  const mText = new McDbMText();
  mText.location = new McGePoint3d(0, 0, 0);
  mText.textHeight = 5;
  mText.width = 100;
  mText.contents = "第一行\\P第二行\\L下划线\\O上划线";
  mText.reCompute();
  mxcad.drawEntity(mText);

  // ② 转换：McDbMText → MxCADMText（坑：fromMText 静态工厂；data 是 Slate 富文本文档）
  const custom = MxCADMText.fromMText(mText);
  console.log("富文本节点数:", custom.data.length); // data: IMxEditorDescendant[]

  // ③ 取内部实现（坑：getMTextImp() → MxCADMTextImp；entityType 区分 custom/mtext）
  const imp = custom.getMTextImp();
  console.log("实体类型:", imp.entityType); // "mtext"（源自原生多行文字）

  // ④ 编辑富文本（坑：data 是节点数组；text+fontSize/bold/color 是样式 run）
  const edited: any[] = [
    { type: "paragraph", children: [{ text: "已编辑富文本", fontSize: 5, bold: true, color: [255, 0, 0] }] },
  ];
  custom.data = edited;
  custom.position = new McGePoint3d(0, 50, 0);
  custom.maxWidth = 100;
  custom.textBaseHeight = 5;
  mxcad.drawEntity(custom); // 作为自定义实体绘制

  // ⑤ 转回：MxCADMText → McDbMText（坑：toMText 返回数组，可拆分多实体）
  const entArr = MxCADMText.toMText(custom);
  console.log("转回实体数:", entArr.length); // 可能 >1（拆分分支）
  for (const e of entArr) {
    e.visible = true;
    mxcad.drawEntity(e);
  }

  // ⑥ 坑：强制不拆散（setEntityType('mtext') + isIntegrityLockedMText）
  const locked = MxCADMText.fromMText(mText);
  locked.getMTextImp().setEntityType("mtext");
  locked.getMTextImp().isIntegrityLockedMText = true;
  console.log("锁定类型:", locked.getMTextImp().entityType); // "mtext"
  mxcad.updateDisplay();
}

export function setupMtextMxcadmtextConvertRoundtrip(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "MxCADMText 双向转";
  btn.onclick = () => {
    runMtextMxcadmtextConvertRoundtrip().catch((e) => console.error("[mtext-mxcadmtext-convert-roundtrip]", e));
  };
  toolbar.appendChild(btn);
}