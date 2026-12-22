// src/features/pat-pattern-parse.ts — 功能模块：.pat 图案文件解析：*ID,名称 起点 + 线定义行 → ((线1) (线2)…) 供 addPatternDefinition（GBK 编码坑）
// 知识点 id: pat-pattern-parse（agent 训练语料）｜ 生成: 2026-12-22T04:59:34.332Z｜ generatedBy: template
import { MxCpp, McDbCircle, McGePoint3d, MxCADUtility } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runPatPatternParse() {

  // ── .pat 解析（对应 usePatternFilling.ts 的 useConvertPatFile）──
  // 输入：.pat 文本（`*ID,显示名` 开始图案，后续行 = 线定义）
  // 输出：{ id, name, value }[]，value = "((线1) (线2)…)" 即 addPatternDefinition 的 sDefinitionData
  type PatInfo = { id: string; name: string; value: string };
  function convertPatFile(content: string): PatInfo[] {
    const patterns: PatInfo[] = [];
    let current: PatInfo | null = null;
    for (const line of content.split("\n")) {
      if (line.trim() === "") continue;                       // 空行跳过
      if (line.startsWith("*")) {                             // 图案起点：*ID,显示名
        if (current) { current.value += ")"; patterns.push(current); }  // 收尾上一条
        const info = line.substring(1).split(",").map(s => s.trim());
        current = { id: info[0], name: info[1], value: "(" };
      } else {                                                // 线定义行
        if (!current) { console.error("Invalid .pat: missing *"); return patterns; }
        // 每条线定义 → (角度,基点x,基点y,偏移x,偏移y,[划长,空长…])；".5"→"0.5" 补零
        const lineString = line.trim().split(",").map(v => v.startsWith(".") ? "0" + v : v).join();
        current.value += (current.value === "(" ? "(" : " (") + lineString + ")";
      }
    }
    if (current) { current.value += ")"; patterns.push(current); }  // 收尾最后一条
    return patterns;
  }

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 一段 .pat 文本（交叉线图案：两条 45° 线，第二条带划长/空长）
  const patText = `*MYHATCH,My Cross Hatch
  45, 0,0, 0,0.25
  45, 0.176776695,0, 0,0.25, 0.125,-0.0625`;
  const [pattern] = convertPatFile(patText);
  // pattern.value === "((45, 0,0, 0,0.25) (45, 0.176776695,0, 0,0.25, 0.125,-0.0625))"  ← 与 d.ts 示例串逐字相同

  // ② 用解析出的 value 注册图案 + 设为当前图案
  mxcad.addPatternDefinition(pattern.id, pattern.value);   // 解析结果直接可用
  mxcad.drawPatternDefinition = pattern.id;

  // ③ 画闭合区域 + 点内填充
  const circle = new McDbCircle();
  circle.center = new McGePoint3d(0, 0, 0);
  circle.radius = 120;
  mxcad.drawEntity(circle);
  const hatch = MxCADUtility.builderHatchFromPoint(circle.center);
  if (hatch) { hatch.patternAngle = 0; mxcad.drawHatch(hatch, 2); }
  mxcad.updateDisplay();
  mxcad.zoomAll();
}

export function setupPatPatternParse(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = ".pat 图案文件解析：*I";
  btn.onclick = () => {
    runPatPatternParse().catch((e) => console.error("[pat-pattern-parse]", e));
  };
  toolbar.appendChild(btn);
}