// src/features/propertieswindow-getentityproperties.ts — 功能模块：实体属性窗口：MxCpp.PropertiesWindow.getEntityProperties(id) 返回自定义属性数组
// 知识点 id: propertieswindow-getentityproperties（agent 训练语料）｜ 生成: 2026-12-28T04:53:48.476Z｜ generatedBy: template
import { MxCpp, MxCADUiPrEntity } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPropertieswindowGetentityproperties() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 交互选实体（坑：go() 返回 McObjectId|null——取消 null）
  const getEnt = new MxCADUiPrEntity();
  getEnt.setMessage("\n选择实体查看属性:");
  const entId = await getEnt.go();
  if (!entId) return;

  // ② 实体自定义属性（坑：getEntityProperties(id) 返回 MxPropertiesWindowCustomValue[]——{sVarName,iVarType,val,isOnlyRead}）
  //    真实：useRightDrawer.ts:406 MxCpp.PropertiesWindow.getEntityProperties(objId)
  const props = MxCpp.PropertiesWindow.getEntityProperties(entId);
  console.log("实体属性:", props.length, "项");
  props.slice(0, 5).forEach((p: any) => console.log(" ", p.sVarName, "| 类型:", p.iVarType, "| 值:", p.val, "| 只读:", p.isOnlyRead));
}

export function setupPropertieswindowGetentityproperties(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "实体属性窗口：MxCpp.P";
  btn.onclick = () => {
    runPropertieswindowGetentityproperties().catch((e) => console.error("[propertieswindow-getentityproperties]", e));
  };
  toolbar.appendChild(btn);
}