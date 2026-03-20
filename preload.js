//使用contextBridgeApi定义global变量，暴露给渲染进程使用
const { contextBridge,ipcRenderer} = require('electron')

contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  ping: () => ipcRenderer.invoke('ping')
  // 除函数之外，我们也可以暴露变量
})
//为了将脚本附在渲染进城上，在BrowserWindow实例中设置preload属性，指向preload.js文件