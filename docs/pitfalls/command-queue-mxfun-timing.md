---
id: command-queue-mxfun-timing
title: MxFun 未就绪直接 addCommand 会丢命令（npm 形态时序）
domain: pitfalls
related: [command-queue-registration]
---

# MxFun 未就绪直接 addCommand 会丢命令

- **前提**：npm 形态（`mxcad` 按 ESM import，非 UMD）下，应用 bootstrap 完成前 `MxFun` 可能尚未就绪。
- **动作**：用队列统一注册——`store.state.MxFun !== null ? MxFun.addCommand(cmd, fun) : commands.push({ cmd, fun })`；bootstrap 完成后 `registerCommand()` 冲刷队列。命令调用统一走 `MxFun.sendStringToExecute`。
- **后果**：`store.state.MxFun === null` 时直接 `MxFun.addCommand` 会**静默丢命令**（无报错，命令永不生效）。
- **出处**：mxcad-skill `references/pitfalls.md`（rule-mxfun-on-callback-is-any / rule-callcommand-fake-boolean）；d.ts 对照。
- **验证**：✅ 已对照真实 d.ts + 实测。
