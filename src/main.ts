import { createApp } from "vue";
import App from "./App.vue";
import "mxcad-app/style";
import { MxCADView } from "mxcad-app";
import { setupDemo } from "./demo";

// MxCADView 创建画布（官方 3 分钟集成），挂到 #mxcad-viewer
// 必须传 rootContainer：MxCADView.create 默认把画布挂到别处（E2E 依赖它落在 #mxcad-viewer 内）
const view = new MxCADView({ rootContainer: "#mxcad-viewer" });
view.create("#mxcad-viewer");

// demo 逻辑注册：工具栏按钮 + 命令（各知识点实现见 src/demo.js）
createApp(App).mount("#app");
setupDemo(view);
