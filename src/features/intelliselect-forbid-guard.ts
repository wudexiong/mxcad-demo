// src/features/intelliselect-forbid-guard.ts — 功能模块：临时禁用智能选择：new MxCADTempForbiddenIntelliSelect(true) + restoreSettings() 编辑守卫
// 知识点 id: intelliselect-forbid-guard（agent 训练语料）｜ 生成: 2026-12-25T06:42:37.890Z｜ generatedBy: template
import { MxCADTempForbiddenIntelliSelect, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runIntelliselectForbidGuard() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 进入编辑流程：临时禁用智能选择（坑：isForbidden=true 禁用；构造时保存原设置）
  const guard = new MxCADTempForbiddenIntelliSelect(true);
  console.log("智能选择已临时禁用（编辑中）");

  // ② 编辑期间：智能选择被禁用（拾取/点击不触发自动智能选中）
  //    例如：被编辑实体不会因悬停/点击被智能选中，避免干扰编辑交互

  // ③ 结束编辑：恢复智能选择（坑：restoreSettings() 恢复构造时保存的设置）
  guard.restoreSettings();
  console.log("智能选择已恢复");

  // ④ 演示：再次禁用+恢复（守卫可复用；或用变量持引用）
  const guard2 = new MxCADTempForbiddenIntelliSelect();
  guard2.restoreSettings();
  console.log("守卫可重复禁用/恢复");
}

export function setupIntelliselectForbidGuard(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "临时禁用智能选择：new M";
  btn.onclick = () => {
    runIntelliselectForbidGuard().catch((e) => console.error("[intelliselect-forbid-guard]", e));
  };
  toolbar.appendChild(btn);
}