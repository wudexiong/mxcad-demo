// src/features/openfile-openwebfile-fetch.ts — 功能模块：打开 DWG/mxweb 文件：mxcad.openWebFile(url, retCall?) + FetchAttributes 枚举 + getCurrentOpenFileMd5
// 知识点 id: openfile-openwebfile-fetch（agent 训练语料）｜ 生成: 2026-12-28T02:11:09.840Z｜ generatedBy: template
import { MxCpp, FetchAttributes } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runOpenfileOpenwebfileFetch() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① FetchAttributes 位组合枚举（坑：LOAD_TO_MEMORY=1/PERSIST_FILE=4/REPLACE=16；位或组合）
  console.log(
    "FetchAttributes:",
    FetchAttributes.EMSCRIPTEN_FETCH_LOAD_TO_MEMORY,
    FetchAttributes.EMSCRIPTEN_FETCH_PERSIST_FILE,
    FetchAttributes.EMSCRIPTEN_FETCH_REPLACE
  );

  // ② 当前打开文件 MD5（坑：openWebFile 成功后 getCurrentOpenFileMd5 取 md5；脏检测/打印参数用）
  console.log("当前文件 MD5:", mxcad.getCurrentOpenFileMd5());

  // ③ 打开文件（坑：openWebFile(url, retCall?)——retCall 回调 iRet===0 成功；fetchAttributes 控制内存/IndexedDB）
  //    真实：command/index.ts:134 const isOpen = mxcad.openWebFile(filePath, (iRet) => {
  //            hideLoading(); if (iRet === 0) { res(true); ... if (isWaiteTzFile) mxcad.getImp().loadTz(fileTzPath) } })
  //    fetchAttributes 位或：LOAD_TO_MEMORY | PERSIST_FILE | REPLACE（电子版）/ LOAD_TO_MEMORY（浏览器）
  //    注：需服务器 URL，实际调用见 ts-command；此处演示 API 面
  console.log("openWebFile 需服务器 URL（见 ts-command 真实调用）");
}

export function setupOpenfileOpenwebfileFetch(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "打开 DWG/mxweb 文";
  btn.onclick = () => {
    runOpenfileOpenwebfileFetch().catch((e) => console.error("[openfile-openwebfile-fetch]", e));
  };
  toolbar.appendChild(btn);
}