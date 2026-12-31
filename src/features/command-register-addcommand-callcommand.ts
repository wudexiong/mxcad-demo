// src/features/command-register-addcommand-callcommand.ts — 功能模块：命令注册：MxFun.addCommand(name,fn,flag?) 注册命令 + callCommand(name,param,retCall?) 调用
// 知识点 id: command-register-addcommand-callcommand（agent 训练语料）｜ 生成: 2026-12-31T02:21:35.142Z｜ generatedBy: template
import { MxCpp } from "mxcad";
import { MxFun } from "mxdraw"; // 坑: MxFun 从 mxdraw 导入（cycle 82 同款坑）

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCommandRegisterAddcommandCallcommand() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 注册自定义命令（真实: command/index.ts:174 addCommand("OpenDwg", async () => {...})）
  //    坑: addCommand(cmdName:string, fun:Function, cmdFlag?:number)——cmdName 字符串、fun 函数、cmdFlag 位标志可选
  //    坑: cmdFlag 用位标志（MCRX_CMD_TRANSPARENT=1 | MCRX_CMD_NOPRV=4 等，按位或组合勿相加；枚举仅 d.ts 类型，运行时勿 import——用数字或省略）
  MxFun.addCommand("Mx_MyCustomCmd", () => {
    console.log("自定义命令被执行: Mx_MyCustomCmd");
    mxcad.updateDisplay();
  });

  // ② 调用命令（真实: command/index.ts 大量 callCommand("OpenDwg", ...)）
  //    坑: callCommand(cmd:string, param:string, retCall?: (param:any)=>void)——param 字符串、retCall 回调收结果
  MxFun.callCommand("Mx_MyCustomCmd", "", (res) => {
    console.log("命令返回:", res);
  });
  console.log("已注册并调用命令: Mx_MyCustomCmd");
}

export function setupCommandRegisterAddcommandCallcommand(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "命令注册：MxFun.add";
  btn.onclick = () => {
    runCommandRegisterAddcommandCallcommand().catch((e) => console.error("[command-register-addcommand-callcommand]", e));
  };
  toolbar.appendChild(btn);
}