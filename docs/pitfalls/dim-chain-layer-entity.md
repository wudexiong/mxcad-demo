---
id: dim-chain-layer-entity
title: 未入库实体赋层只认 layerId（drawText 返回 id 需另设）
domain: pitfalls
related: [dim-chain-hand-drawn]
---

# 未入库实体赋层只认 layerId

- **前提**：给还没 `addEntity` 入库的新实体（`McDbLine`/`McDbText` 等）设置图层。
- **动作**：直接赋 `entity.layerId = layId`（`layId` 来自 `getDatabase().getLayerTable().get(LAYER)`）；不要只设字符串名。
- **后果**：`drawText` 这类**实例款**返回的是对象 id（`McObjectId`），它本身没有 `.layerId` 可写——需 `id.getMcDbEntity()!.layerId = layId` 在入库后另设；只设名称不生效。
- **出处**：mxcad-skill `references/pitfalls.md`（rule-entity-layer-* 系列）；d.ts 对照。
- **验证**：✅ 已对照真实 d.ts + 实测。
