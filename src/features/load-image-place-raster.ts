// src/features/load-image-place-raster.ts — 功能模块：图片加载与放置：loadImage 异步载图 + addImageDefine 注册定义 + McDbRasterImage 放置
// 知识点 id: load-image-place-raster（agent 训练语料）｜ 生成: 2026-12-22T08:30:00.972Z｜ generatedBy: template
import { McDbRasterImage, McGePoint3d, McGeVector3d, MxCpp } from "mxcad";
import { MxFun } from "mxdraw";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runLoadImagePlaceRaster() {

  const mxcad = MxCpp.getCurrentMxCAD();
  const url = "https://cdn.pixabay.com/photo/2022/11/15/12/23/winter-7593872_960_720.jpg";

  // ① 异步载图（回调式，包 Promise 才能 await）
  await new Promise<void>((resolve) => {
    mxcad.loadImage(url, (image) => {
      if (!image) { MxFun.acutPrintf("加载图片失败"); resolve(); return; } // 坑：undefined = 失败

      // ② 注册图像定义（isConvertBase64=true 转 base64 存定义）
      const id = mxcad.addImageDefine(url, "demo-image.jpg", true);

      // ③ 放置图像实体（定义 + 尺寸 + 方向）
      const img = new McDbRasterImage();
      img.setImageDefId(id);
      img.setDwgImageSize(image.width, image.height);
      const width = mxcad.mxdraw.viewCoordLong2Cad(100); // 像素→CAD 换算
      const height = (image.height / image.width) * width;
      const origin = new McGePoint3d(0, 0, 0);
      const uCorner = McGeVector3d.kXAxis.clone().mult(width); // 沿 X 尺寸
      const vOnPlane = McGeVector3d.kYAxis.clone().mult(height); // 沿 Y 尺寸
      img.setOrientation(origin, uCorner, vOnPlane);

      // ④ 画入
      mxcad.drawEntity(img);
      mxcad.updateDisplay();
      MxFun.acutPrintf(`已放置图片 ${image.width}x${image.height}px`);
      resolve();
    });
  });
}

export function setupLoadImagePlaceRaster(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "图片加载与放置：loadIm";
  btn.onclick = () => {
    runLoadImagePlaceRaster().catch((e) => console.error("[load-image-place-raster]", e));
  };
  toolbar.appendChild(btn);
}