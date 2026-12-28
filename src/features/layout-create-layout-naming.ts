// src/features/layout-create-layout-naming.ts — 功能模块：创建布局：mxcad.createLayout(name) 返回 McObjectId + LayoutN 最小未用编号 + getAllLayoutName 刷新
// 知识点 id: layout-create-layout-naming（agent 训练语料）｜ 生成: 2026-12-28T02:56:47.419Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLayoutCreateLayoutNaming() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 现有布局名（坑：getAllLayoutName() 返回 McGeStringArray——length()/at(i)，勿 forEach/map）
  //    真实：ModelNav.vue layouts 来自 useDrawingModelLayer（getAllLayoutName 读全部名）
  const allNames = mxcad.getAllLayoutName();

  // ② LayoutN 最小未用编号（坑：从现有 Layout{N} 提取 N 找最小未用；删过布局有空洞，勿用 length+1）
  //    真实：ModelNav.vue:33 getNextAvailableLayoutNumber——usedNumbers 收集 → candidate 从 1 找最小未用
  const used = new Set<number>();
  for (let i = 0; i < allNames.length(); i++) {
    const m = allNames.at(i).match(/^Layout(\d+)$/);
    if (m) used.add(parseInt(m[1], 10));
  }
  let num = 1;
  while (used.has(num)) num++;
  const name = `Layout${num}`;

  // ③ 创建布局（坑：createLayout(name) 返回 McObjectId；创建后 getAllLayoutName 会含它，但需手动刷新列表）
  //    真实：ModelNav.vue:121 MxCpp.getCurrentMxCAD().createLayout(name)
  const id = mxcad.createLayout(name);
  console.log("创建布局:", name, "| id:", id, "| 创建后布局数:", mxcad.getAllLayoutName().length());

  // ④ 切换/刷新（坑：setCurrentLayout(name) 切换；列表刷新需重新 getAllLayoutName）
  //    真实：ModelNav.vue:123 layouts.value.push({name}); updateVisibleLayouts()
  mxcad.setCurrentLayout(name);
  console.log("当前布局:", mxcad.getCurrentLayout());
}

export function setupLayoutCreateLayoutNaming(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "创建布局：mxcad.cre";
  btn.onclick = () => {
    runLayoutCreateLayoutNaming().catch((e) => console.error("[layout-create-layout-naming]", e));
  };
  toolbar.appendChild(btn);
}