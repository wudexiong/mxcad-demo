// src/features/dim-chain.ts — 功能模块：建筑尺寸三道链手绘（45° 短划，非箭头）
// 知识点 id: dim-chain-hand-drawn（agent 训练语料）
// 核心代码源自 corpus/dim-chain/points/dim-chain-hand-drawn.md，原样保留（仅把模块级初始化包进 ensureInit，避免 MxCAD 未就绪时执行）。
import { MxCpp, McDbLine, McGePoint3d } from "mxcad";

const LAYER = "TK-标注";
const H = 300;      // 字高 = 纸面 mm × 比例分母
const TICK = 160;   // 45° 短划（对角 ±160）
const OVER = 150;   // 尺寸界线超出尺寸线量
const GAP = 1600;   // 小于此宽放不下字 → 引出线外移

let mxcad: any = null;
let layId: any = null;

// MxCAD 就绪后懒初始化（模块级副作用移到此处，首次点击时执行）
function ensureInit() {
  if (layId) return;
  mxcad = MxCpp.getCurrentMxCAD();
  mxcad.addLayer(LAYER);
  layId = mxcad.getDatabase().getLayerTable().get(LAYER);
}

function line(x1: number, y1: number, x2: number, y2: number) {
  const l = new McDbLine();
  l.startPoint = new McGePoint3d(x1, y1, 0);
  l.endPoint = new McGePoint3d(x2, y2, 0);
  l.layerId = layId;            // 未入库赋层只认 layerId（pitfalls 同名规则——配方自己先示范）
  mxcad.drawEntity(l);
}
function textC(x: number, y: number, s: string, rot = 0) {
  const id = mxcad.drawText(x, y, s, H, rot, 1, 0);   // 实例款！horizontalMode 1=水平居中
  id.getMcDbEntity()!.layerId = layId;                // 入库后设同样认（同一规则的另一合法路）
}
const tick = (x: number, y: number) => line(x - TICK, y - TICK, x + TICK, y + TICK);

// 水平尺寸一道：尺寸线在 y=dy，界线从特征点 featY 起画
function dimH(x1: number, x2: number, dy: number, featY: number, txt?: string) {
  const over = dy > featY ? OVER : -OVER;
  line(x1, featY, x1, dy + over);            // 界线 ×2（超出尺寸线 150）
  line(x2, featY, x2, dy + over);
  line(x1, dy, x2, dy);                      // 尺寸线
  tick(x1, dy); tick(x2, dy);                // 45° 起止短划
  const s = txt ?? String(Math.round(Math.abs(x2 - x1)));   // 默认标实测值，别手抄
  if (Math.abs(x2 - x1) < GAP) {             // 放不下：引出线 + 字外移
    const dir = x1 < x2 ? -1 : 1, mid = (x1 + x2) / 2;
    line(mid - 900 * dir, dy + 700, mid + 900 * dir, dy + 700);
    textC(mid + 1800 * dir, dy + 700, s);
  } else textC((x1 + x2) / 2, dy + 320, s);  // 字在尺寸线上方
}
// dimV 同构（尺寸线 x=dx、界线自 featX 起、短划用同一 tick）
function dimV(y1: number, y2: number, dx: number, featX: number, txt?: string) {
  const over = dx > featX ? OVER : -OVER;
  line(featX, y1, dx + over, y1);            // 界线 ×2
  line(featX, y2, dx + over, y2);
  line(dx, y1, dx, y2);                      // 尺寸线
  tick(dx, y1); tick(dx, y2);
  const s = txt ?? String(Math.round(Math.abs(y2 - y1)));
  textC(dx - 320, (y1 + y2) / 2, s, 90);     // 竖字走 rot=90
}

// —— 知识点主逻辑：画一个示例墙段轮廓 + 三道尺寸链 ——
function drawDimChainDemo() {
  ensureInit();
  // 示例：一段外轮廓（墙），尺寸标注于下方/左侧
  const wall: [number, number][] = [[0, 0], [9000, 0], [9000, 5200], [0, 5200]];
  for (let i = 0; i < wall.length; i++) {
    const a = wall[i], b = wall[(i + 1) % wall.length];
    line(a[0], a[1], b[0], b[1]);
  }
  // 分道特征点（开间/进深分割）
  const xs = [0, 3000, 6000, 9000];
  const ys = [0, 2600, 5200];
  // 三道水平尺寸链：最近道 offset=3400，逐道外推 3000（下道文字底距上道尺寸线 ≥1500）
  const chainBase = -1600;                       // 最内道尺寸线 y
  const step = 3000;
  // 第一道：分段（开间）
  for (let i = 0; i < xs.length - 1; i++) dimH(xs[i], xs[i + 1], chainBase, 0);
  // 第二道：分两大段
  dimH(xs[0], xs[2], chainBase - step, 0);
  dimH(xs[2], xs[3], chainBase - step, 0);
  // 第三道：总长
  dimH(xs[0], xs[3], chainBase - 2 * step, 0);
  // 一道竖向尺寸链（进深）
  dimV(ys[0], ys[1], -1200, 0);
  dimV(ys[1], ys[2], -1200, 0);
  // 图名注记（简化）：文字 + 双横线
  textC(4500, chainBase - 2 * step - 1400, "示例平面图 1:100", 0);
}

export function setupDimChain(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "三道尺寸链（45°短划）";
  btn.onclick = () => {
    try {
      drawDimChainDemo();
      mxcad?.updateDisplay();
    } catch (e) { console.error("[dim-chain]", e); }
  };
  toolbar.appendChild(btn);
}
