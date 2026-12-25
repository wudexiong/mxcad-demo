// src/features/customentity-mcdbcustom-dwgfiler.ts — 功能模块：自定义实体：McDbCustomEntity 继承 + rxInit 注册 + dwgIn/OutFields 序列化 + worldDraw
// 知识点 id: customentity-mcdbcustom-dwgfiler（agent 训练语料）｜ 生成: 2026-12-25T05:33:31.231Z｜ generatedBy: template
import { McDbCustomEntity, IMcDbDwgFiler, McDbLine, McGeMatrix3d, McGePoint3d, McGePoint3dArray, MxCADWorldDraw, MxCpp } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runCustomentityMcdbcustomDwgfiler() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 自定义实体（坑：McDbCustomEntity 是抽象类，必须实现 create/getTypeName/dwgInFields/dwgOutFields/worldDraw）
  class McDbTestLineCustom extends McDbCustomEntity {
    private pt1: McGePoint3d = new McGePoint3d();
    private pt2: McGePoint3d = new McGePoint3d();
    private matrix: McGeMatrix3d = new McGeMatrix3d();

    constructor(imp?: any) {
      super(imp);
    }

    public create(imp: any): McDbCustomEntity {
      return new McDbTestLineCustom(imp);
    }

    public getTypeName(): string {
      return "McDbTestLineCustom";
    }

    // DWG 序列化（坑：readPoint("key").val 读 / writePoint("key", val) 写，字段名类型对称）
    public dwgInFields(filter: IMcDbDwgFiler): boolean {
      this.pt1 = filter.readPoint("pt1").val;
      this.pt2 = filter.readPoint("pt2").val;
      return true;
    }
    public dwgOutFields(filter: IMcDbDwgFiler): boolean {
      filter.writePoint("pt1", this.pt1);
      filter.writePoint("pt2", this.pt2);
      return true;
    }

    // 绘制（坑：worldDraw 里 draw.drawEntity + transformBy 应用矩阵）
    public worldDraw(draw: MxCADWorldDraw): void {
      const tmpline = new McDbLine(this.pt1, this.pt2);
      tmpline.transformBy(this.matrix);
      draw.drawEntity(tmpline);
    }

    // 夹点编辑（坑：moveGripPointsAt 内先 this.assertWrite()）
    public moveGripPointsAt(iIndex: number, dXOffset: number, dYOffset: number, dZOffset: number) {
      this.assertWrite();
      if (iIndex === 0) {
        this.pt1.x += dXOffset;
        this.pt1.y += dYOffset;
        this.pt1.z += dZOffset;
      } else if (iIndex === 1) {
        this.pt2.x += dXOffset;
        this.pt2.y += dYOffset;
        this.pt2.z += dZOffset;
      }
    }
    public getGripPoints(): McGePoint3dArray {
      const ret = new McGePoint3dArray();
      ret.append(this.pt1);
      ret.append(this.pt2);
      return ret;
    }

    // 变换（坑：preMultBy 累积矩阵 + assertWrite）
    public transformBy(mat: McGeMatrix3d): boolean {
      this.matrix = this.matrix.preMultBy(mat);
      this.assertWrite();
      return true;
    }

    // 外包（坑：getBoundingBox 返回 {minPt, maxPt, ret}）
    public getBoundingBox(): { minPt: McGePoint3d; maxPt: McGePoint3d; ret: boolean } {
      const minX = Math.min(this.pt1.x, this.pt2.x);
      const minY = Math.min(this.pt1.y, this.pt2.y);
      const maxX = Math.max(this.pt1.x, this.pt2.x);
      const maxY = Math.max(this.pt1.y, this.pt2.y);
      return { minPt: new McGePoint3d(minX, minY, 0), maxPt: new McGePoint3d(maxX, maxY, 0), ret: true };
    }

    public setPoints(p1: McGePoint3d, p2: McGePoint3d) {
      this.assertWrite();
      this.pt1 = p1.clone();
      this.pt2 = p2.clone();
    }
  }

  // ② 注册类型（坑：rxInit() 注册，MxCAD 创建后调用）
  new McDbTestLineCustom().rxInit();

  // ③ 创建并绘制（坑：drawEntity 画自定义实体，worldDraw 自动调用）
  const myline = new McDbTestLineCustom();
  myline.setPoints(new McGePoint3d(0, 0, 0), new McGePoint3d(100, 0, 0));
  mxcad.drawEntity(myline);
  mxcad.updateDisplay();
}

export function setupCustomentityMcdbcustomDwgfiler(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "自定义实体：McDbCust";
  btn.onclick = () => {
    runCustomentityMcdbcustomDwgfiler().catch((e) => console.error("[customentity-mcdbcustom-dwgfiler]", e));
  };
  toolbar.appendChild(btn);
}