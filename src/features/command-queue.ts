// src/features/command-queue.ts — 功能模块：命令注册队列（npm 形态专属时序）
// 知识点 id: command-queue-registration（agent 训练语料）
// 核心代码源自 corpus/command-queue/points/command-queue-registration.md，原样保留。
import { MxCpp, McDbPolyline, McGePoint3d } from "mxcad";
import { MxFun, store } from "mxdraw";   // store = mxdraw 自带 pinia 状态容器

const commands: { cmd: string; fun: () => void }[] = [];

// 就绪后冲刷队列（应用 bootstrap 完成、MxFun 可用时调一次）
export function registerCommand() {
  while (commands.length) {
    const { cmd, fun } = commands.shift()!;
    MxFun.addCommand(cmd, fun);
  }
}

// 统一入口：MxFun 未就绪 → 入队；已就绪 → 直接注册
export const addCommand = (cmd: string, fun: () => void) =>
  store.state.MxFun !== null ? MxFun.addCommand(cmd, fun) : commands.push({ cmd, fun });

// 命令调用：字符串命令走 sendStringToExecute（bind 出 callCommand 别名）
export const callCommand = MxFun.sendStringToExecute.bind(MxFun);

// —— 知识点主逻辑：注册一个真实命令并调用（队列时序演示）——
function drawSample() {
  const mxcad = MxCpp.getCurrentMxCAD();
  // 一个 L 形墙 + 圆窗，作为命令的真实产物
  const poly = new McDbPolyline();
  poly.addVertexAt(new McGePoint3d(0, 0, 0));
  poly.addVertexAt(new McGePoint3d(6000, 0, 0));
  poly.addVertexAt(new McGePoint3d(6000, 4000, 0));
  poly.addVertexAt(new McGePoint3d(0, 4000, 0));
  poly.isClosed = true;
  mxcad.drawEntity(poly);
  mxcad.drawCircle(3000, 2000, 800);
  mxcad.updateDisplay();
}

export function setupCommandQueue(toolbar: HTMLElement) {
  // 用队列注册（MxFun 可能未就绪 → 入队，registerCommand 冲刷）；演示队列时序
  addCommand("MxDemo_DrawSample", drawSample);
  const btn = document.createElement("button");
  btn.textContent = "命令队列注册+调用";
  btn.onclick = () => {
    try {
      registerCommand();            // 冲刷队列（幂等）
      callCommand("MxDemo_DrawSample");
    } catch (e) { console.error("[command-queue]", e); }
  };
  toolbar.appendChild(btn);
}
