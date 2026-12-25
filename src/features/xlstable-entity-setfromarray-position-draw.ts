// src/features/xlstable-entity-setfromarray-position-draw.ts — 功能模块：Excel 表格实体：new McDbXlsxTable() + setFromArray/setMergeCells + position/styleName 绘制
// 知识点 id: xlstable-entity-setfromarray-position-draw（agent 训练语料）｜ 生成: 2026-12-25T07:06:27.419Z｜ generatedBy: template
import { MxCpp, McDbXlsxTable, McGePoint3d, TableRenderDirection } from "mxcad";

// —— 知识点代码（源自 corpus，包进 run 以支持顶层 await / 懒初始化）——
async function runXlstableEntitySetfromarrayPositionDraw() {

  const mxcad = MxCpp.getCurrentMxCAD();

  // ① 构造表格实体（坑：McDbXlsxTable 是自定义实体，extends McDbCustomEntity）
  const table = new McDbXlsxTable();

  // ② 渲染方向（坑：字符串枚举 TableRenderDirection，默认 BottomRight；非数字）
  table.renderDirection = TableRenderDirection.BottomRight;

  // ③ 整体默认列宽/行高（坑：colWidth/rowHeight 默认值；逐列/行可用 setColumnWidth/setRowHeight 覆盖）
  table.colWidth = 50;
  table.rowHeight = 20;

  // ④ 从二维数组设数据（坑：setFromArray(any[][])；单元格可为字符串或 Slate 富文本）
  const data = [
    ["表头1", "表头2", "表头3", "表头4"],
    ["数据1", "数据2", "数据3", "数据4"],
    ["数据5", "数据6", "数据7", "数据8"],
  ];
  table.setFromArray(data);

  // ⑤ 合并单元格（坑：setMergeCells([{row,col,rowspan,colspan}]) 合并区域；如标题行跨 4 列）
  table.setMergeCells([{ row: 0, col: 0, rowspan: 1, colspan: 4 }]);
  table.setCellValue(0, 0, "合并标题");

  // ⑥ 逐列宽/逐行高（坑：0-based；覆盖整体默认值）
  table.setColumnWidth(0, 80);
  table.setRowHeight(0, 30);

  // ⑦ 插入点（坑：position 渲染必需，不设整张表不显示）
  table.position = new McGePoint3d(0, 0, 0);

  // ⑧ 样式名（坑：styleName 非空——worldDraw 整张表不画；见 [[xlsx-table-constructor-14defaults]]）
  table.styleName = "STANDARD";

  // ⑨ 绘制 + 缩放 + 刷新
  mxcad.drawEntity(table);
  mxcad.zoomAll();
  mxcad.updateDisplay();
}

export function setupXlstableEntitySetfromarrayPositionDraw(toolbar: HTMLElement) {
  const btn = document.createElement("button");
  btn.textContent = "Excel 表格实体：new";
  btn.onclick = () => {
    runXlstableEntitySetfromarrayPositionDraw().catch((e) => console.error("[xlstable-entity-setfromarray-position-draw]", e));
  };
  toolbar.appendChild(btn);
}