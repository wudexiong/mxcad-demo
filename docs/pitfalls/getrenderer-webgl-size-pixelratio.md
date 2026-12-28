---
id: getrenderer-webgl-size-pixelratio-pitfall
title: 视图渲染器：mxdraw.getRenderer() 返回 WebGLRenderer + getSize 尺寸 + getMxFunTHREE() 取 THREE — 踩坑记录
domain: pitfalls
related: [getrenderer-webgl-size-pixelratio]
---

# 视图渲染器：mxdraw.getRenderer() 返回 WebGLRenderer + getSize 尺寸 + getMxFunTHREE() 取 THREE — 踩坑记录

> 知识点 `getrenderer-webgl-size-pixelratio` 相关的坑点（前提/动作/后果/验证），agent 检索避免重踩。

## 关键模式与坑点
- **验证**：✅ 已对照真实 d.ts + 实测。
