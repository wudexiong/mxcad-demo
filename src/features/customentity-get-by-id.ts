// src/features/customentity-get-by-id.ts — 功能模块：取自定义实体：McObjectId.getMcDbCustomEntity() 返回 McDbCustomEntity + MxCADUiPrEntity.setFilter 过滤
// 知识点 id: customentity-get-by-id（agent 训练语料）｜ 生成: 2026-12-28T04:01:47.046Z｜ generatedBy: template
import { MxCpp, MxCADUiPrEntity, MxCADResbuf, McDbCustomEntity } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCustomentityGetById() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 交互选择自定义实体（坑：setFilter(filter) 过滤——filter.AddMcDbEntityTypes("CUSTOMENTITY")）
  //    真实：MultiLeaderCommand.ts:76-78 getEnt.setFilter(filter); filter.AddMcDbEntityTypes("CUSTOMENTITY")
  const getEnt = new MxCADUiPrEntity();
  getEnt.setMessage("\n选择自定义实体:");
  const filter = new MxCADResbuf();
  filter.AddMcDbEntityTypes("CUSTOMENTITY");
  getEnt.setFilter(filter);

  // ② 拾取（坑：go() 返回 McObjectId|null（取消 null）；getMcDbCustomEntity() 返回 McDbCustomEntity|null）
  //    真实：MultiLeaderCommand.ts:79-82 const entId = await getEnt.go(); if(!entId) return; ent = entId.getMcDbCustomEntity()
  const entId = await getEnt.go();
  if (!entId) { console.log("取消"); return; }
  const ent = entId.getMcDbCustomEntity();
  if (!ent) { console.log("非自定义实体"); return; }

  // ③ 类型判断（坑：instanceof McDbCustomEntity（抽象基类）；实体已取到可直接用）
  console.log("自定义实体:", ent, "| instanceof McDbCustomEntity:", ent instanceof McDbCustomEntity);
}

export function setupCustomentityGetById(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "取自定义实体：McObjec";
  btn.onclick = () => {
    runCustomentityGetById().catch((e) => console.error("[customentity-get-by-id]", e));
  };
  toolbar.appendChild(btn);
}