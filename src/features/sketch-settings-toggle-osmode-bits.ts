// src/features/sketch-settings-toggle-osmode-bits.ts — 功能模块：草稿设置开关系统变量（SNAPMODE/ORTHOMODE/GRIDMODE/LWDISPLAY）+ OSMODE 捕捉位标志组合 + showLineWeight
// 知识点 id: sketch-settings-toggle-osmode-bits（agent 训练语料）｜ 生成: 2026-12-28T02:37:35.007Z｜ generatedBy: template
import { MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runSketchSettingsToggleOsmodeBits() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 草稿设置开关系统变量（坑：setSysVarLong/getSysVarLong 读 0/1；
  //    SNAPMODE(栅格捕捉)/GRIDMODE(栅格)/ORTHOMODE(正交)/AUTOSNAP(极轴)/OSMODE(对象捕捉)/DYNTRACE(对象追踪)/DYNINPUT(DYN)/LWDISPLAY(线宽)）
  //    真实：sketchSettingsOptions.ts setSysVarLongSketchSettings(key, status) → getMxCadObj().setSysVarLong(key, status)
  const orthoBefore = mxcad.getSysVarLong("ORTHOMODE");
  console.log("ORTHOMODE:", orthoBefore);
  mxcad.setSysVarLong("GRIDMODE", 1);

  // ② OSMODE 捕捉位标志组合（坑：End=1|Mid=2|Cen=4|Node=8|Quad=16|Int=32|Ins=64|Perp=128|Tan=256|Near=512|App=2048|Ext=4096|Par=8192|Off=16384；按位与判开、|加、&~去）
  //    真实：sketchSettingsOptions.ts getSysVarLongSketchSettingsOsMode(type) = (osMode & type) === 0 ? Off : On
  //          countSysVarLongSketchSettingsOsMode = isShow ? iOsModeVal | type : iOsModeVal & ~type
  const osMode = mxcad.getSysVarLong("OSMODE");
  const End = 1, Mid = 2, Cen = 4, Int = 32, Perp = 128;
  const withEndMid = osMode | End | Mid;   // 加端点+中点
  const noPerp = withEndMid & ~Perp;       // 去垂足
  console.log("OSMODE:", osMode, "| 端点开:", (osMode & End) !== 0, "| 组合:", noPerp);
  mxcad.setSysVarLong("OSMODE", noPerp);

  // ③ 线宽显示开关（坑：showLineWeight(isShow) 同步 LWDISPLAY 系统变量）
  //    真实：sketchSettingsOptions.ts LWDISPLAY → MxCpp.getCurrentMxCAD().showLineWeight(status === On) + setSysVarLong
  mxcad.showLineWeight(true);
  mxcad.setSysVarLong("LWDISPLAY", 1);

  // ④ 栅格切换后刷新（坑：GRIDMODE 变更后 clearOpenGLBuffer + updateDisplay 重绘）
  //    真实：sketchSettingsOptions.ts if (key == "GRIDMODE") { getMxCadObj().clearOpenGLBuffer(); getMxCadObj().updateDisplay(); }
  if (mxcad.getSysVarLong("GRIDMODE") === 1) { mxcad.clearOpenGLBuffer(); mxcad.updateDisplay(); }
}

export function setupSketchSettingsToggleOsmodeBits(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "草稿设置开关系统变量（SNA";
  btn.onclick = () => {
    runSketchSettingsToggleOsmodeBits().catch((e) => console.error("[sketch-settings-toggle-osmode-bits]", e));
  };
  toolbar.appendChild(btn);
}