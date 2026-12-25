// src/features/dimstyle-drawdimstyle-byname.ts — 功能模块：当前标注样式：mxcad.drawDimStyle 按名 get/set + addDimStyle(分组) 创建
// 知识点 id: dimstyle-drawdimstyle-byname（agent 训练语料）｜ 生成: 2026-12-25T06:50:04.914Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runDimstyleDrawdimstyleByname() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 读当前标注样式（坑：drawDimStyle 是 mxcad 对象属性，按名字符串；非 getCurrentlyDimStyleId）
  const oldStyle = mxcad.drawDimStyle;
  console.log("当前标注样式:", oldStyle);

  // ② 坑：addTextStyle(name, font, bigfont, xscale) 建文字样式（标注 DIMTXSTY 用）
  const textId = mxcad.addTextStyle("DimStyle106Text", "txt.shx", "gbcbig.shx", 1);

  const dimStyleName = "DimStyle106";

  // ③ 坑：addDimStyle(name, doubleData, intData, stringData, idData) 建标注样式（DIM 变量分组）
  //    doubleData: 比例类 (41=DIMSCALE, 0.18=DIMASZ, 141=DIMTXT, 0.09=DIMGAP, 40=DIMEXO, 200=DIMEXE)
  //    intData:    开关类 (77=DIMTAD, 1; 271=DIMUPT, 3)
  //    stringData: 字符类 (3=DIMPOST, "%%c<>")
  //    idData:     对象id类 (340=DIMTXSTY, textId.id)
  const dimStyleId = mxcad.addDimStyle(
    dimStyleName,
    "41,0.18,141,0.09,40,200",
    "77,1,271,3",
    '3,"%%c<>"',
    `340,${textId.id}`
  );
  console.log("标注样式 id:", dimStyleId.id);

  // ④ 坑：mxcad.drawDimStyle = name 设当前绘制标注样式（get/set 按名）
  mxcad.drawDimStyle = dimStyleName;
  console.log("已切到标注样式:", mxcad.drawDimStyle);

  // ⑤ 画对齐标注（用当前标注样式；drawDimAligned 见 [[aligned-dimension-drawdim]]）
  mxcad.drawDimAligned(0, 4000, 300, 4500, 150, 4600);

  // ⑥ 恢复原标注样式（坑：预览/临时用后 restore；getPreviewImg 模式）
  mxcad.drawDimStyle = oldStyle;
  console.log("已恢复标注样式:", mxcad.drawDimStyle);

  mxcad.zoomAll();
  mxcad.updateDisplay();
}

export function setupDimstyleDrawdimstyleByname(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "当前标注样式：mxcad.d";
  btn.onclick = () => {
    runDimstyleDrawdimstyleByname().catch((e) => console.error("[dimstyle-drawdimstyle-byname]", e));
  };
  toolbar.appendChild(btn);
}