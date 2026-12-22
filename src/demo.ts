// src/demo.ts — 汇总仓库入口：把所有功能模块的按钮挂到工具栏
// 每个功能模块（src/features/<feature>.ts）导出一个 setup<Feature>(toolbar)，在此统一接线。
// 知识清单（含知识点 id，供 agent 检索）见 README 与各 feature 文件头注释。
import { setupWorlddrawPreviewUserdraw } from "./features/worlddraw-preview-userdraw";
import { setupCurrentSelectGet } from "./features/current-select-get";
import { setupCalcbulgeThreePoint } from "./features/calcbulge-three-point";
import { setupLoadImagePlaceRaster } from "./features/load-image-place-raster";
import { setupCurrentSelectHighlight } from "./features/current-select-highlight";
import { setupCurveTangentDirection } from "./features/curve-tangent-direction";
import { setupHatchLoopExtract } from "./features/hatch-loop-extract";
import { setupEntityCloneDeepcopy } from "./features/entity-clone-deepcopy";
import { setupPolylineVertexEdit } from "./features/polyline-vertex-edit";
import { setupTextEntityBoundingbox } from "./features/text-entity-boundingbox";
import { setupZoomEntityBoundingbox } from "./features/zoom-entity-boundingbox";
import { setupCurveArclengthParameterize } from "./features/curve-arclength-parameterize";
import { setupEntityPromptMxcaduiprentity } from "./features/entity-prompt-mxcaduiprentity";
import { setupIntPromptMxcaduiprint } from "./features/int-prompt-mxcaduiprint";
import { setupCrossingselectWindowSelect } from "./features/crossingselect-window-select";
import { setupAnglePromptMxcaduiprangle } from "./features/angle-prompt-mxcaduiprangle";
import { setupDistPromptMxcaduiprdist } from "./features/dist-prompt-mxcaduiprdist";
import { setupExplodeEntityDecompose } from "./features/explode-entity-decompose";
import { setupFindentatpointPickEntity } from "./features/findentatpoint-pick-entity";
import { setupPolylineVertexAccess } from "./features/polyline-vertex-access";
import { setupSelectionSetAllselectBatch } from "./features/selection-set-allselect-batch";
import { setupKeywordPromptMxcaduiprkeyword } from "./features/keyword-prompt-mxcaduiprkeyword";
import { setupSavefileDatabaseSerialize } from "./features/savefile-database-serialize";
import { setupArcBulgeTangentConstraint } from "./features/arc-bulge-tangent-constraint";
import { setupMeasuringRadiusDiameter } from "./features/measuring-radius-diameter";
import { setupPencilFreehandPolyline } from "./features/pencil-freehand-polyline";
import { setupEntityInfoQuery } from "./features/entity-info-query";
import { setupViewBackgroundColor } from "./features/view-background-color";
import { setupMeasuringDistanceMath } from "./features/measuring-distance-math";
import { setupZoomWindowKeyword } from "./features/zoom-window-keyword";
import { setupWatermarkDomOverlay } from "./features/watermark-dom-overlay";
import { setupBlockAttributeEdit } from "./features/block-attribute-edit";
import { setupCurveSamplingGetSamplePoints } from "./features/curve-sampling-getSamplePoints";
import { setupAngularDimensionDrawdimangular } from "./features/angular-dimension-drawdimangular";
import { setupDiametricDimensionCompute } from "./features/diametric-dimension-compute";
import { setupRadialDimensionCompute } from "./features/radial-dimension-compute";
import { setupRotatedDimensionDrawrotated } from "./features/rotated-dimension-drawrotated";
import { setupAlignedDimensionDrawdim } from "./features/aligned-dimension-drawdim";
import { setupPatPatternParse } from "./features/pat-pattern-parse";
import { setupPatternFillBuilderhatchPoint } from "./features/pattern-fill-builderhatch-point";
import { setupDraftingSettingsSysvarUnits } from "./features/drafting-settings-sysvar-units";
import { setupTextMtextEntityConstruct } from "./features/text-mtext-entity-construct";
import { setupLengthenLineArcExtend } from "./features/lengthen-line-arc-extend";
import { setupInsertBlockDynamicScaleAttributes } from "./features/insert-block-dynamic-scale-attributes";
import { setupMlineDrawPreview } from "./features/mline-draw-preview";
import { setupBlockeditSessionNoCommit } from "./features/blockedit-session-no-commit";
import { setupStretchGripSelectionDirection } from "./features/stretch-grip-selection-direction";
import { setupArrayOffsetDirectionMatrix } from "./features/array-offset-direction-matrix";
import { setupMeasureAreaHatchGetareaZero } from "./features/measure-area-hatch-getarea-zero";
import { setupLayerTableSyncStatus } from "./features/layer-table-sync-status";
import { setupRevcloudBulgeSubsection } from "./features/revcloud-bulge-subsection";
import { setupRafChunkedDraw } from "./features/raf-chunked-draw";
import { setupTempEntityPreview } from "./features/temp-entity-preview";
import { setupDimChain } from "./features/dim-chain";
import { setupCommandQueue } from "./features/command-queue";
import { setupDonutPolylineTwoArcs } from "./features/donut-polyline-two-arcs";

export function setupDemo(view: any) {
  const toolbar = document.getElementById("toolbar");
  setupCurrentSelectGet(toolbar);
  setupCalcbulgeThreePoint(toolbar);
  setupLoadImagePlaceRaster(toolbar);
  setupCurrentSelectHighlight(toolbar);
  setupCurveTangentDirection(toolbar);
  setupHatchLoopExtract(toolbar);
  setupEntityCloneDeepcopy(toolbar);
  setupPolylineVertexEdit(toolbar);
  setupTextEntityBoundingbox(toolbar);
  setupZoomEntityBoundingbox(toolbar);
  setupCurveArclengthParameterize(toolbar);
  setupEntityPromptMxcaduiprentity(toolbar);
  setupIntPromptMxcaduiprint(toolbar);
  setupCrossingselectWindowSelect(toolbar);
  setupAnglePromptMxcaduiprangle(toolbar);
  setupDistPromptMxcaduiprdist(toolbar);
  setupExplodeEntityDecompose(toolbar);
  setupFindentatpointPickEntity(toolbar);
  setupPolylineVertexAccess(toolbar);
  setupSelectionSetAllselectBatch(toolbar);
  setupKeywordPromptMxcaduiprkeyword(toolbar);
  setupSavefileDatabaseSerialize(toolbar);
  setupArcBulgeTangentConstraint(toolbar);
  setupMeasuringRadiusDiameter(toolbar);
  setupPencilFreehandPolyline(toolbar);
  setupEntityInfoQuery(toolbar);
  setupViewBackgroundColor(toolbar);
  setupMeasuringDistanceMath(toolbar);
  setupZoomWindowKeyword(toolbar);
  setupWatermarkDomOverlay(toolbar);
  setupBlockAttributeEdit(toolbar);
  setupCurveSamplingGetSamplePoints(toolbar);
  setupAngularDimensionDrawdimangular(toolbar);
  setupDiametricDimensionCompute(toolbar);
  setupRadialDimensionCompute(toolbar);
  setupRotatedDimensionDrawrotated(toolbar);
  setupAlignedDimensionDrawdim(toolbar);
  setupPatPatternParse(toolbar);
  setupPatternFillBuilderhatchPoint(toolbar);
  setupDraftingSettingsSysvarUnits(toolbar);
  setupTextMtextEntityConstruct(toolbar);
  setupLengthenLineArcExtend(toolbar);
  setupInsertBlockDynamicScaleAttributes(toolbar);
  setupMlineDrawPreview(toolbar);
  setupBlockeditSessionNoCommit(toolbar);
  setupStretchGripSelectionDirection(toolbar);
  setupArrayOffsetDirectionMatrix(toolbar);
  setupMeasureAreaHatchGetareaZero(toolbar);
  setupLayerTableSyncStatus(toolbar);
  setupRevcloudBulgeSubsection(toolbar);
  if (!toolbar) { console.warn("toolbar 不存在"); return; }
  // 每个 feature 往 toolbar 追加自己的功能按钮（接线顺序 = 按钮顺序 = E2E 自省顺序）
  setupWorlddrawPreviewUserdraw(toolbar);
  setupRafChunkedDraw(toolbar);
  setupTempEntityPreview(toolbar);
  setupDimChain(toolbar);
  setupCommandQueue(toolbar);
  setupDonutPolylineTwoArcs(toolbar);

  // —— E2E 自省：暴露已接线功能清单，供端到端测试断言 ——
  // 每个 setup 恰好追加一个按钮，按接线顺序打 data-feature（feature 文件名 = 稳定标识）。
  const features = ["current-select-get","calcbulge-three-point","load-image-place-raster","current-select-highlight","curve-tangent-direction","hatch-loop-extract","entity-clone-deepcopy","polyline-vertex-edit","text-entity-boundingbox","zoom-entity-boundingbox","curve-arclength-parameterize","entity-prompt-mxcaduiprentity","int-prompt-mxcaduiprint","crossingselect-window-select","angle-prompt-mxcaduiprangle","dist-prompt-mxcaduiprdist","explode-entity-decompose","findentatpoint-pick-entity","polyline-vertex-access","selection-set-allselect-batch","keyword-prompt-mxcaduiprkeyword","savefile-database-serialize","arc-bulge-tangent-constraint","measuring-radius-diameter","pencil-freehand-polyline","entity-info-query","view-background-color","measuring-distance-math","zoom-window-keyword","watermark-dom-overlay","block-attribute-edit","curve-sampling-getSamplePoints","angular-dimension-drawdimangular","diametric-dimension-compute","radial-dimension-compute","rotated-dimension-drawrotated","aligned-dimension-drawdim","pat-pattern-parse","pattern-fill-builderhatch-point","drafting-settings-sysvar-units","text-mtext-entity-construct","lengthen-line-arc-extend","insert-block-dynamic-scale-attributes","mline-draw-preview","blockedit-session-no-commit","stretch-grip-selection-direction","array-offset-direction-matrix","measure-area-hatch-getarea-zero","layer-table-sync-status","revcloud-bulge-subsection","worlddraw-preview-userdraw","raf-chunked-draw","temp-entity-preview","dim-chain","command-queue","donut-polyline-two-arcs"];
  (window as any).__MXCADE2E__ = { features };
  Array.from(toolbar.querySelectorAll("button")).forEach((b, i) => {
    if (features[i]) (b as HTMLElement).dataset.feature = features[i];
  });
}
