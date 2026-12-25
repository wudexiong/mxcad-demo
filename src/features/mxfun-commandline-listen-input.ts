// src/features/mxfun-commandline-listen-input.ts — 功能模块：命令行交互：MxFun.listenForCommandLineInput 监听 + setCommandLineInputData 写入 + isRunningCommand
// 知识点 id: mxfun-commandline-listen-input（agent 训练语料）｜ 生成: 2026-12-25T07:32:08.038Z｜ generatedBy: template
import { MxFun } from "mxdraw";
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxfunCommandlineListenInput() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 监听命令行输入（坑：MxFun 从 mxdraw 导入；回调收到命令行消息更新）
  MxFun.listenForCommandLineInput((data) => {
    // data.msCmdTip 命令提示 / data.msCmdText 当前输入 / data.msCmdDisplay 消息记录
    console.log("命令提示:", data.msCmdTip, "当前输入:", data.msCmdText, "记录:", data.msCmdDisplay);
  });

  // ② 读 UI 数据（坑：getUIData() 返回命令行/光标等 UI 状态）
  const uiData = MxFun.getUIData();
  console.log("UI 数据存在:", !!uiData);

  // ③ 是否正在运行命令（坑：isRunningCommand() 布尔——快捷键/设置判断避免打断）
  console.log("命令运行中:", MxFun.isRunningCommand());

  // ④ 写入命令行数据（坑：setCommandLineInputData(text, keyCode)——keyCode 13=Enter 确认关键字）
  //    真实用法：Mx_lengthen.ts:495 关键字选择后 MxFun.setCommandLineInputData(optionKey, 13)
  MxFun.setCommandLineInputData("Y", 13);
  console.log("已写入命令行输入");

  // ⑤ 发送字符串执行命令（坑：sendStringToExecute(cmd, args?) 返回 boolean；callCommand 是其 bind）
  //    真实用法：command.ts:193 callCommand = MxFun.sendStringToExecute.bind(MxFun)
  // const ok = MxFun.sendStringToExecute("ZOOM", "E"); // 非交互命令，安全演示
}

export function setupMxfunCommandlineListenInput(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "命令行交互：MxFun.li";
  btn.onclick = () => {
    runMxfunCommandlineListenInput().catch((e) => console.error("[mxfun-commandline-listen-input]", e));
  };
  toolbar.appendChild(btn);
}