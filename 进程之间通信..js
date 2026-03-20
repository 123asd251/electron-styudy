// Electron 的主进程和渲染进程有着清楚的分工并且不可互换。
// 这代表着无论是从渲染进程直接访问 Node.js 接口，
// 亦或者是从主进程访问 HTML 文档对象模型 (DOM)，都是不可能的。

// 解决这一问题的方法是使用进程间通信 (IPC)
// 可以使用 Electron 的 ipcMain 模块和 ipcRenderer 模块来进行进程间通信


// 为了从你的网页向主进程发送消息，你可以使用 ipcMain.handle 设置一个主进程处理程序（handler）
// 然后在预处理脚本中暴露一个被称为 ipcRenderer.invoke 的函数来触发该处理程序（handler）。

// 向渲染器添加一个叫做 ping() 的全局函数来演示这一点
// 这个函数返回一个从主进程获取的字符串


// 1.首先在预加载脚本设置invoke调用：
//永远都不会想要通过预加载直接暴露整个 ipcRenderer 模块。
//  这将使得你的渲染器能够直接向主进程发送任意的 IPC 信息，
// 会使得其成为恶意代码最强有力的攻击媒介。
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  // 通过 ipcRenderer.invoke 调用主进程中的 ping 处理程序
  ping: () => ipcRenderer.invoke('ping')
  // 除函数之外，我们也可以暴露变量
})

// 2.在主进程中设置处理程序：
const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('path')
const preloadPath = path.join(__dirname, 'preload.js')
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: preloadPath
    }
  })
  win.loadFile('index.html')
}
app.whenReady().then(() => {
  // 通过 ipcRenderer.invoke 调用主进程中的 ping 处理程序
  ipcMain.handle('ping', () => 'pong')
  createWindow()
})

// 3.最后在渲染器中使用这个函数：
const func = async () => {
// 通过 ipcRenderer.invoke 调用主进程中的 ping 处理程序
  const response = await window.versions.ping()
  console.log(response) // 打印 'pong'
}

func()


