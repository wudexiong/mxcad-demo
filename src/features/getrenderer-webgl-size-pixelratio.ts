// src/features/getrenderer-webgl-size-pixelratio.ts — 功能模块：视图渲染器：mxdraw.getRenderer() 返回 WebGLRenderer + getSize 尺寸 + getMxFunTHREE() 取 THREE
// 知识点 id: getrenderer-webgl-size-pixelratio（agent 训练语料）｜ 生成: 2026-12-28T04:12:50.888Z｜ generatedBy: template
import { MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runGetrendererWebglSizePixelratio() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 取 THREE（坑：mxcad-demo 无 three 依赖——MxFun.getMxFunTHREE() 返回 THREE，勿 import * as THREE）
  //    真实：CreateMxCADOLD.ts:71 const THREE = MxFun.getMxFunTHREE()
  const THREE = MxFun.getMxFunTHREE();

  // ② 渲染器（坑：getRenderer() 返回 THREE.WebGLRenderer——as any 访问 getSize/getPixelRatio/domElement）
  //    真实：Cursor.ts:62 const renderer = this.mxcad.mxdraw.getRenderer()
  const renderer = mxcad.mxdraw.getRenderer() as any;
  if (!renderer) { console.log("无渲染器"); return; }

  // ③ 渲染尺寸（坑：getSize(target) 填 target——需 THREE.Vector2 对象（内部 .set），勿传裸 {width,height}）
  //    真实：CreateMxCADOLD.ts:76-77 let size = new THREE.Vector2(); mxDraw.getRenderer().getSize(size)
  const size = new THREE.Vector2();
  renderer.getSize(size);

  // ④ 渲染器信息（坑：getPixelRatio() 方法/domElement 画布——勿当属性直读 pixelRatio）
  console.log("渲染器:", !!renderer, "| 尺寸:", size.width, "x", size.height, "| 像素比:", renderer.getPixelRatio?.(), "| 画布:", renderer.domElement);
}

export function setupGetrendererWebglSizePixelratio(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "视图渲染器：mxdraw.g";
  btn.onclick = () => {
    runGetrendererWebglSizePixelratio().catch((e) => console.error("[getrenderer-webgl-size-pixelratio]", e));
  };
  toolbar.appendChild(btn);
}