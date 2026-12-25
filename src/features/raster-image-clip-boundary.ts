// src/features/raster-image-clip-boundary.ts — 功能模块：光栅图像裁剪：McDbRasterImage setClipBoundary(kPoly/点数组) + setClip(true) + clipBoundary() 回读
// 知识点 id: raster-image-clip-boundary（agent 训练语料）｜ 生成: 2026-12-25T02:17:59.007Z｜ generatedBy: template
import { McDbCircle, McDb, McDbRasterImage, McGePoint3d, McGePoint3dArray, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runRasterImageClipBoundary() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 放置图片（坑：drawImage 返回 McObjectId，getMcDbEntity 取实体）
  const id = mxcad.drawImage(0, 0, 100, 60, 0, "demo.jpg", true, 100, 60);
  const img = id.getMcDbEntity() as McDbRasterImage;

  // ② 圆采样 → 点数组（坑：McGePoint3dArray 用 append 逐点加）
  const { minPt, maxPt } = img.getBoundingBox();
  const insertPt = minPt.clone().addvec(maxPt.sub(minPt).mult(1 / 2));  // 图片中心
  let dR = maxPt.x - minPt.x;
  if (dR < (maxPt.y - minPt.y)) dR = maxPt.y - minPt.y;
  dR *= 0.3;
  const circle = new McDbCircle(insertPt.x, insertPt.y, 0, dR);
  const samplePoints = circle.getSamplePoints(dR * 0.00001);            // 密集采样
  const aryPoint = new McGePoint3dArray();
  samplePoints.forEach((val, _type, dxf) => {
    if (dxf === 1010) aryPoint.append(new McGePoint3d(val.x, val.y, val.z));
  });

  // ③ 设裁剪边界（坑：kPoly=2 多边形；第三参 isWroldCoords 默认 false）
  img.setClipBoundary(McDb.ClipBoundaryType.kPoly, aryPoint, true);

  // ④ 启用裁剪（坑：必须 setClip(true)）
  img.setClip(true);

  // ⑤ 回读验证（坑：clipBoundary().length() 是方法）
  console.log("裁剪类型:", img.clipBoundaryType(), "| 点数:", img.clipBoundary().length(), "| 启用:", img.isClip());

  mxcad.updateDisplay();
}

export function setupRasterImageClipBoundary(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "光栅图像裁剪：McDbRas";
  btn.onclick = () => {
    runRasterImageClipBoundary().catch((e) => console.error("[raster-image-clip-boundary]", e));
  };
  toolbar.appendChild(btn);
}