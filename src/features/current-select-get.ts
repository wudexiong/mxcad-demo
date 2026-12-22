// src/features/current-select-get.ts — 功能模块：读取当前选择集：MxCADUtility.getCurrentSelect() → McObjectId[]（isFilterOffLayers 过滤 + isValid 校验）
// 知识点 id: current-select-get（agent 训练语料）｜ 生成: 2026-12-22T08:45:30.202Z｜ generatedBy: template
import { MxCADUtility, MxCpp, McObjectId, MxCADSelectionSet } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCurrentSelectGet() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 读取当前选择集（坑：返回裸 McObjectId[]，非 Promise）
  let ids: McObjectId[] = MxCADUtility.getCurrentSelect();
  // 或带过滤选项：跳过关闭图层
  // ids = MxCADUtility.getCurrentSelect({ isFilterOffLayers: true });

  // ② 校验：长度 + 有效性（坑：失效对象 isInvalid，勿只信 length）
  const hasValid = ids.length > 0 && ids.some((id) => id.isValid());

  // ③ 空选择 → 交互式回退（真实命令 Mx_Stretch 的做法）
  if (ids.length <= 0) {
    const ss = new MxCADSelectionSet();
    if (!(await ss.userSelect("选择对象"))) return; // 未选则返回
    ids = ss.getIds();
  }

  // ④ 用选择集做事（此处仅打印对象名）
  for (const id of ids) {
    const ent = id.getMcDbEntity();
    if (ent) console.log(ent.objectName);
  }

  // ⑤ 配套：读取选框角点（真实命令 Mx_Stretch 用）
  const { point1, point2 } = MxCADUtility.getCurrentSelectPoints(); // {point1, point2, isvalid}

  // ⑥ 清空选择（真实命令 deselect：取消选中）
  MxCADUtility.getCurrentSelect(); // 读（触发选中状态刷新）
  mxcad.clearMxCurrentSelect();
  mxcad.mxdraw.clearMxCurrentSelect();
}

export function setupCurrentSelectGet(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "读取当前选择集：MxCADU";
  btn.onclick = () => {
    runCurrentSelectGet().catch((e) => console.error("[current-select-get]", e));
  };
  toolbar.appendChild(btn);
}