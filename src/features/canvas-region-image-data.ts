// src/features/canvas-region-image-data.ts — 功能模块：区域截图：createCanvasImageData(cb, {width, height, range_pt1, range_pt2}) 回调收 imageData
// 知识点 id: canvas-region-image-data（agent 训练语料）｜ 生成: 2026-12-28T03:37:35.431Z｜ generatedBy: template
import { MxCpp, McGePoint3d } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCanvasRegionImageData() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 截图范围角点（坑：range_pt1/range_pt2 是 THREE.Vector3——McGePoint3d.toVector3()）
  //    真实：DWGCutDialog/index.vue:248-249 range_pt1: minPt.toVector3(), range_pt2: maxPt.toVector3()
  const minPt = new McGePoint3d(-100, -100, 0).toVector3();
  const maxPt = new McGePoint3d(200, 150, 0).toVector3();

  // ② 区域截图（坑：createCanvasImageData(cb, param) 回调收 imageData:string（base64）；宽高控制导出尺寸）
  //    真实：DWGCutDialog/index.vue:240-251 mxcad.mxdraw.createCanvasImageData(
  //          (imageData:string)=>{ resolve(imageData); mxcad.setAttribute({ShowCoordinate:true}); },
  //          { width: jpg_width, height: jpg_height, range_pt1: minPt.toVector3(), range_pt2: maxPt.toVector3() })
  mxcad.mxdraw.createCanvasImageData(
    (imageData: string) => {
      console.log("区域图像数据:", imageData.slice(0, 32) + "...", "| 长度:", imageData.length);
      // 可用于预览/存储（DWGCutDialog 存 cutBoxList；此处仅演示）
    },
    {
      width: 800,
      height: 600,
      range_pt1: minPt,
      range_pt2: maxPt,
    }
  );
}

export function setupCanvasRegionImageData(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "区域截图：createCan";
  btn.onclick = () => {
    runCanvasRegionImageData().catch((e) => console.error("[canvas-region-image-data]", e));
  };
  toolbar.appendChild(btn);
}