// src/features/mxcad-events-subscribe-onoff.ts — 功能模块：mxcad 事件订阅：on(\"selectChange\"/\"databaseModify\"/\"objectModified\") + off + callEvent
// 知识点 id: mxcad-events-subscribe-onoff（agent 训练语料）｜ 生成: 2026-12-25T05:46:17.332Z｜ generatedBy: template
import { MxCpp, McObjectId, McDbLine, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxcadEventsSubscribeOnoff() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 订阅选择变化（坑：on("selectChange", (ids: McObjectId[]) => void)）
  const onSelect = (ids: McObjectId[]) => {
    console.log("选中实体数:", ids.length, "首个有效:", ids[0] && ids[0].isValid());
  };
  mxcad.on("selectChange", onSelect);

  // ② 订阅数据库修改（坑：on("databaseModify", () => void)）
  const onDbModify = () => console.log("数据库已修改");
  mxcad.on("databaseModify", onDbModify);

  // ③ 订阅对象修改（坑：objectModified 回调 entitys[{id, erase, status}]，status 1删/2增/0改；需 EnableObjectModificationEvent）
  const onObjModified = (param: { cmd: string; entitys: { id: McObjectId; erase: boolean; status: number }[] }) => {
    console.log("修改命令:", param.cmd, "实体数:", param.entitys.length);
  };
  mxcad.on("objectModified", onObjModified);

  // ④ 手动触发一次（坑：callEvent(name, param) 手动触发；引擎事件自动触发）
  mxcad.callEvent("sysVarChanged", "LTSCALE");

  // ⑤ 画实体触发 databaseModify（坑：drawEntity 改库 → databaseModify 事件）
  const line = new McDbLine(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0));
  mxcad.drawEntity(line);
  mxcad.updateDisplay();

  // ⑥ 取消订阅（坑：off(name, fun) 按同一函数引用注销；匿名函数无法注销）
  mxcad.off("selectChange", onSelect);
  mxcad.off("databaseModify", onDbModify);
  mxcad.off("objectModified", onObjModified);
}

export function setupMxcadEventsSubscribeOnoff(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "mxcad 事件订阅：on(";
  btn.onclick = () => {
    runMxcadEventsSubscribeOnoff().catch((e) => console.error("[mxcad-events-subscribe-onoff]", e));
  };
  toolbar.appendChild(btn);
}