// src/features/propertieswindow-callback-register.ts — 功能模块：属性窗口：注册 onEvent_getProperties/onEvent_setProperties 回调 + setEntitySupportCustom 开启支持
// 知识点 id: propertieswindow-callback-register（agent 训练语料）｜ 生成: 2026-12-28T05:03:01.953Z｜ generatedBy: template
import { MxCpp, MxCADUiPrEntity, McObjectId, MxPropertiesWindowCustomValueType } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPropertieswindowCallbackRegister() {

  // ① 注册属性读取回调（坑：属性窗口读实体自定义属性时调用——返回 MxPropertiesWindowCustomValue[]）
  //    真实：mxcad.d.ts onEvent_getProperties 示例——id.getMcDbEntity() + getxDataDouble("DN")
  MxCpp.PropertiesWindow.onEvent_getProperties((id: McObjectId) => {
    const ent = id.getMcDbEntity();
    if (!ent) return [];
    const dn = ent.getxDataDouble("DN");
    const ret: any[] = [];
    if (dn.ret) {
      ret.push({ sVarName: "DN", iVarType: MxPropertiesWindowCustomValueType.kDouble, val: dn.val, isOnlyRead: false });
    }
    return ret;
  });

  // ② 注册属性写入回调（坑：属性窗口改属性时调用——prop 为 {sVarName,iVarType,val,isOnlyRead}）
  //    真实：mxcad.d.ts onEvent_setProperties 示例——prop.sVarName == "DN" 时 setxDataDouble
  MxCpp.PropertiesWindow.onEvent_setProperties((id: McObjectId, prop: any) => {
    const ent = id.getMcDbEntity();
    if (!ent) return;
    if (prop.sVarName === "DN") ent.setxDataDouble("DN", prop.val);
  });

  // ③ 交互选实体（坑：go() 返回 McObjectId|null——取消 null）
  const getEnt = new MxCADUiPrEntity();
  getEnt.setMessage("\n选择实体开启自定义属性:");
  const entId = await getEnt.go();
  if (!entId) return;

  // ④ 开启自定义属性支持 + 写 xdata（真实：mxcad.d.ts setEntitySupportCustom 示例——setEntitySupportCustom(idText) 后 setxDataDouble("DN",100)）
  MxCpp.PropertiesWindow.setEntitySupportCustom(entId);
  entId.getMcDbEntity()?.setxDataDouble("DN", 100);

  // ⑤ 读回（getEntityProperties → 走注册的 onEvent_getProperties；真实：useRightDrawer.ts:406）
  const props = MxCpp.PropertiesWindow.getEntityProperties(entId);
  console.log("自定义属性:", props.length, "项");
  props.forEach((p: any) => console.log(" ", p.sVarName, "=", p.val));

  // ⑥ 写入（setEntityProperties → 走注册的 onEvent_setProperties；真实：useRightDrawer.ts:456——属性改值写回）
  MxCpp.PropertiesWindow.setEntityProperties(entId, { sVarName: "DN", iVarType: MxPropertiesWindowCustomValueType.kDouble, val: 200, isOnlyRead: false });
  console.log("已写入 DN=200");
}

export function setupPropertieswindowCallbackRegister(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "属性窗口：注册 onEven";
  btn.onclick = () => {
    runPropertieswindowCallbackRegister().catch((e) => console.error("[propertieswindow-callback-register]", e));
  };
  toolbar.appendChild(btn);
}