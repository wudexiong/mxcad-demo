// src/features/linetype-custom-addline-typeex.ts — 功能模块：自定义线型：addLinetypeEx(name, 图案串, 文字样式) 返回 McObjectId + isValid 判断
// 知识点 id: linetype-custom-addline-typeex（agent 训练语料）｜ 生成: 2026-12-28T03:20:08.539Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLinetypeCustomAddlineTypeex() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 图案串（坑：格式 (总长,(元素序列),尾长)——L=线/R=圆/T=文字/S=形状/X/Y=偏移；纯虚线用 L 元素）
  //    真实：LinearManagerDialog/hooks.ts parseTextLineTypes——.lin `*名称,外观` 行 + `A,<图案串>` 行（去 A, 前缀）
  const name = "MyCustomDashed";
  const pattern = "(12.7,(\"L=-5.08\",\"L=5.08\"),-10.08)";   // 虚线：长划-短划（L 元素）

  // ② 图案含文字/形状先加载字体（坑：extractShapeFiles 从 [名,形状文件,...] 提取 .shx → addNetworkLoadingFont）
  //    真实：LinearManagerDialog/hooks.ts:28 extractShapeFiles(value)——/\[([^[\]]+)\]/g 匹配方括号 → 第 2 元素补 .shx
  //          hooks.ts:122-126 extractShapeFiles(lineType.value) → MxCpp.App.addNetworkLoadingFont(shapeFiles)
  const shapeFiles = ["ltypeshp.shx"];   // 含 S=/T= 元素的线型需
  MxCpp.App.addNetworkLoadingFont(shapeFiles);

  // ③ 创建线型（坑：addLinetypeEx(name, 图案串, 文字样式?) 返回 McObjectId——isValid() 判断勿判真值）
  //    真实：LinearManagerDialog/hooks.ts:129 const linetype = mxcad.addLinetypeEx(lineType.name, lineType.value || "", "")
  //          130 if (!linetype.isValid()) { useMessage().error("加载失败"); return; }
  const linetype = mxcad.addLinetypeEx(name, pattern, "");
  if (!linetype.isValid()) {
    console.log("线型加载失败:", name);
    return;
  }
  console.log("线型已加载:", name, "| id:", linetype);

  // ④ 设为当前（坑：drawLinetype 读写字符串；getLinetypeTable().get(name) 读记录查重）
  //    真实：d.ts 示例 mxcad.drawLinetype = "MyLineType3"；hooks.ts:96 mxcad.database.getLinetypeTable().get(name)
  const existing = mxcad.database.getLinetypeTable().get(name);
  console.log("线型表记录:", name, "| isErase:", existing.isErase());
  mxcad.drawLinetype = name;
  console.log("当前线型:", mxcad.drawLinetype);
}

export function setupLinetypeCustomAddlineTypeex(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "自定义线型：addLinet";
  btn.onclick = () => {
    runLinetypeCustomAddlineTypeex().catch((e) => console.error("[linetype-custom-addline-typeex]", e));
  };
  toolbar.appendChild(btn);
}