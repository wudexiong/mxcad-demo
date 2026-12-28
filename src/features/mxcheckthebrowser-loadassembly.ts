// src/features/mxcheckthebrowser-loadassembly.ts — 功能模块：浏览器兼容检查：MxCheckTheBrowser() 返回 {ok,error,var} 门 + loadMxCADassembly 加载序列
// 知识点 id: mxcheckthebrowser-loadassembly（agent 训练语料）｜ 生成: 2026-12-28T02:30:49.037Z｜ generatedBy: template
import { MxCheckTheBrowser } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runMxcheckthebrowserLoadassembly() {

  // ① 浏览器兼容检查（坑：MxCheckTheBrowser() → {ok, error, var}；var=检测到的浏览器版本对象如 {chrome:"126"}；ok=false 需提示）
  //    真实：useMxCad.ts:44 const checkBrowser = MxCheckTheBrowser();
  //          if (!checkBrowser.ok) { alert("在线CAD画图提示:" + checkBrowser.error) }
  const check = MxCheckTheBrowser();
  console.log("浏览器兼容 ok:", check.ok, "| 错误:", check.error, "| 检测:", check.var);

  // ② 兼容通过后加载 MxCAD assembly（坑：loadMxCADassembly(call?, locateFile?, wasmBinary?, fontspath?,
  //    networkFonts?, mxcad?, wasmx64?) → Promise<MxCppType>；demo 内 MxCAD 已加载勿重复调用）
  //    真实：d.ts 示例 if (browserCheckResult.ok) { ... await loadMxCADassembly(...) 加载 assembly }
  if (check.ok) {
    console.log("浏览器符合要求，可加载 MxCAD assembly");
  } else {
    console.log("浏览器不符合要求：" + check.error);
  }
}

export function setupMxcheckthebrowserLoadassembly(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "浏览器兼容检查：MxChec";
  btn.onclick = () => {
    runMxcheckthebrowserLoadassembly().catch((e) => console.error("[mxcheckthebrowser-loadassembly]", e));
  };
  toolbar.appendChild(btn);
}