// src/demo.ts — 汇总仓库入口：把所有功能模块的按钮挂到工具栏
// 每个功能模块（src/features/<feature>.ts）导出一个 setup<Feature>(toolbar)，在此统一接线。
// 知识清单（含知识点 id，供 agent 检索）见 README 与各 feature 文件头注释。
import { setupDimChain } from "./features/dim-chain";
import { setupWorlddrawPreviewUserdraw } from "./features/worlddraw-preview-userdraw";
import { setupRafChunkedDraw } from "./features/raf-chunked-draw";
import { setupTempEntityPreview } from "./features/temp-entity-preview";
import { setupCommandQueue } from "./features/command-queue";

export function setupDemo(view: any) {
  const toolbar = document.getElementById("toolbar");
  setupWorlddrawPreviewUserdraw(toolbar);
  setupRafChunkedDraw(toolbar);
  setupTempEntityPreview(toolbar);
  if (!toolbar) { console.warn("toolbar 不存在"); return; }
  // 每个 feature 往 toolbar 追加自己的功能按钮
  setupDimChain(toolbar);
  setupCommandQueue(toolbar);
}
