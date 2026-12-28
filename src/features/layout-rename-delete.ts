// src/features/layout-rename-delete.ts — 功能模块：布局重命名与删除：mxcad.layoutRename(old,new) + deleteLayout(name) 返回 boolean + isValidLayoutName
// 知识点 id: layout-rename-delete（agent 训练语料）｜ 生成: 2026-12-28T03:13:32.752Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLayoutRenameDelete() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 创建临时布局（坑：createLayout(name) 返回 McObjectId；见 [[layout-create-layout-naming]]）
  //    真实：ModelNav.vue:119 addLayout——getNextAvailableLayoutNumber→createLayout
  const name = "TmpRenameLayout";
  const id = mxcad.createLayout(name);
  console.log("创建临时布局:", name, "| id:", id);

  // ② 新名校验（坑：isValidLayoutName——非法字符 \/:*?"<>| 或重名拒绝；真实：ModelNav.vue:135）
  const newName = "TmpRenamedLayout";
  const invalidChars = /[\\/:*?"<>|]/;
  const nameOk = !!newName.trim() && !invalidChars.test(newName);
  console.log("重命名校验:", nameOk, "| 非法字符:", invalidChars.source);

  // ③ 布局重命名（坑：layoutRename(old,new) 返回 boolean 同步；改名后 CAD 侧已变但本地 layouts 需手动同步）
  //    真实：ModelNav.vue:208 const is = mxcad.layoutRename(oldName, newName); if(is){ layouts.value[idx].name = newName; updateVisibleLayouts(); }
  if (nameOk) {
    const is = mxcad.layoutRename(name, newName);
    console.log("重命名", name, "→", newName, ":", is);
  }

  // ④ 布局删除（坑：deleteLayout(name) 返回 boolean；首布局（Model）禁止删除；删除后 splice+修复激活索引）
  //    真实：ModelNav.vue:258 mxcad.deleteLayout(layoutName); layouts.value.splice(i,1); 修复 index
  const delName = newName;
  const isDelete = mxcad.deleteLayout(delName);
  console.log("删除布局", delName, ":", isDelete);

  // ⑤ 刷新（坑：getAllLayoutName 重新读；本地列表需手动同步）
  console.log("剩余布局数:", mxcad.getAllLayoutName().length());
}

export function setupLayoutRenameDelete(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "布局重命名与删除：mxcad";
  btn.onclick = () => {
    runLayoutRenameDelete().catch((e) => console.error("[layout-rename-delete]", e));
  };
  toolbar.appendChild(btn);
}