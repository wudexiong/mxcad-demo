// src/features/ai-init-server-url.ts — 功能模块：AI 服务初始化：MxCpp.Ai.init(serverUrl) + addFunction 注册 AI 可调用功能
// 知识点 id: ai-init-server-url（agent 训练语料）｜ 生成: 2026-12-28T05:11:37.629Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runAiInitServerUrl() {

  // ① 读取 AI 服务地址（真实：CreateMxCAD.ts:271 getAiConfig() || {} 解构 aiUrl）
  //    坑：getAiConfig() 可能返回空——|| {} 兜底再解构
  //    mxServerConfig.json:38 "aiUrl": "http://localhost:7900"（AI 服务地址）
  const aiUrl = "http://localhost:7900";

  // ② 初始化 AI 服务（坑：仅 aiUrl 非空才 init；d.ts: MxAI.init(serverUrl: string): void）
  if (aiUrl) MxCpp.Ai.init(aiUrl);
  console.log("AI 服务已初始化:", aiUrl);

  // ③ 注册 AI 可调用的 CAD 功能（AI agent 通过 addFunction 调进 CAD；d.ts: MxAI.addFunction(name: string, call: any): void）
  MxCpp.Ai.addFunction("createCircle", (radius: number) => {
    console.log("AI 创建圆:", radius);
    return "ok";
  });
  console.log("已注册 AI 可调用功能: createCircle");
}

export function setupAiInitServerUrl(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "AI 服务初始化：MxCpp";
  btn.onclick = () => {
    runAiInitServerUrl().catch((e) => console.error("[ai-init-server-url]", e));
  };
  toolbar.appendChild(btn);
}