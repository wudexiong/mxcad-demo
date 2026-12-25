// src/features/layout-space-switch-allname.ts — 功能模块：布局切换：getAllLayoutName 列出布局 + setCurrentLayout 切换 + getCurrentLayout 读当前
// 知识点 id: layout-space-switch-allname（agent 训练语料）｜ 生成: 2026-12-25T05:40:21.452Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLayoutSpaceSwitchAllname() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 列出全部布局（坑：McGeStringArray 非原生数组——用 length()/at(i)，勿用 forEach/map）
  const names = mxcad.getAllLayoutName();
  const layoutList: string[] = [];
  for (let i = 0; i < names.length(); i++) {
    layoutList.push(names.at(i));
  }
  console.log("布局列表:", layoutList); // ["Model", "布局1", ...]

  // ② 读当前布局（坑：getCurrentLayout() 得当前布局名字符串）
  console.log("当前布局:", mxcad.getCurrentLayout());

  // ③ 切到模型空间（坑：setCurrentLayout(name) 返回 boolean）
  const ok = mxcad.setCurrentLayout("Model");
  console.log("切到 Model:", ok);

  // ④ 若有非 Model 布局，切过去再切回（坑：布局名含 "Model"；切换后须 updateDisplay）
  if (layoutList.length > 1) {
    const target = layoutList.find((n) => n !== "Model");
    if (target) {
      mxcad.setCurrentLayout(target);
      console.log("切到:", target, "当前:", mxcad.getCurrentLayout());
      mxcad.setCurrentLayout("Model");
    }
  }

  // ⑤ 当前布局 id + 视区显示范围（坑：getCurrentLayoutId()/getViewCADCoord()）
  console.log("当前布局 id 有效:", mxcad.getCurrentLayoutId().isValid());
  const vp = mxcad.getViewCADCoord();
  console.log("视区范围:", vp.pt1.x, vp.pt1.y, "→", vp.pt3.x, vp.pt3.y);

  mxcad.updateDisplay();
}

export function setupLayoutSpaceSwitchAllname(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "布局切换：getAllLay";
  btn.onclick = () => {
    runLayoutSpaceSwitchAllname().catch((e) => console.error("[layout-space-switch-allname]", e));
  };
  toolbar.appendChild(btn);
}