// src/features/app-iniset-runtime-options.ts — 功能模块：INI 配置：MxCpp.App.IniSet({key:value}) 设置运行时选项（UseUtf8/BlockInstanceDraw）
// 知识点 id: app-iniset-runtime-options（agent 训练语料）｜ 生成: 2026-12-31T02:25:01.631Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAppInisetRuntimeOptions() {

  // ① 设置 UTF-8 字符集（真实: CreateMxCAD.ts:273 MxCpp.App.IniSet({ UseUtf8: isUseUtf8() })）
  //    坑: IniSet 接收对象 {key:value}（可含多项），返回 boolean 勿当 void
  const ok1 = MxCpp.App.IniSet({ UseUtf8: true });
  console.log("UseUtf8 设置:", ok1);

  // ② 块实例绘制（真实: CreateMxCAD.ts:277 MxCpp.App.IniSet({ BlockInstanceDraw: true })——URL 查询 block_instance_draw）
  //    坑: BlockInstanceDraw 控制块实例绘制；同类项 SupportTruetypeFont/BlockReferenceExGrip（d.ts 示例）
  const ok2 = MxCpp.App.IniSet({ BlockInstanceDraw: true });
  console.log("BlockInstanceDraw 设置:", ok2);
}

export function setupAppInisetRuntimeOptions(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "INI 配置：MxCpp.A";
  btn.onclick = () => {
    runAppInisetRuntimeOptions().catch((e) => console.error("[app-iniset-runtime-options]", e));
  };
  toolbar.appendChild(btn);
}