// src/features/app-getversionstring-builddate.ts — 功能模块：版本信息：MxCpp.App.getVersionString() 版本串 + GetVersionDateString() 打包日期
// 知识点 id: app-getversionstring-builddate（agent 训练语料）｜ 生成: 2026-12-31T02:28:42.614Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAppGetversionstringBuilddate() {

  // ① 版本串（真实: command/index.ts:310 console.log(MxCpp.App.getVersionString())）
  //    坑: getVersionString(): string——返回版本字符串
  const ver = MxCpp.App.getVersionString();
  console.log("MxCAD 版本:", ver);

  // ② 打包日期（真实: d.ts GetVersionDateString():string——打包日期串，与 getVersionString 互补）
  //    坑: GetVersionDateString(): string——返回打包日期（构建信息）
  const date = MxCpp.App.GetVersionDateString();
  console.log("MxCAD 打包日期:", date);
}

export function setupAppGetversionstringBuilddate(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "版本信息：MxCpp.App";
  btn.onclick = () => {
    runAppGetversionstringBuilddate().catch((e) => console.error("[app-getversionstring-builddate]", e));
  };
  toolbar.appendChild(btn);
}