//导入模块，使用commonjs引入两个electron模块：app和BrowserWindow
//app模块 控制应用程序的生命周期，
// BrowserWindow模块 创建和管理应用程序的窗口

 //Electron 遵循 JavaScript 传统约定，
 // 以帕斯卡命名法 (PascalCase) 命名可实例化的类 (如 BrowserWindow, Tray 和 Notification)，
 // 以驼峰命名法 (camelCase) 命名不可实例化的函数、变量等 (如 app, ipcRenderer, webContents) 。
// const { app, BrowserWindow } = require('electron')

// 为了在编写 TypeScript 代码时进行更好的类型检查，可以选择从electron/main导入主进程模块。
const { app, BrowserWindow,ipcMain } = require('electron/main')
//预加载脚本路径
const path = require('path')
// __dirname 字符串指向当前正在执行的脚本的路径(在本例中，它指向你的项目的根文件夹)。
// path.join API 将多个路径联结在一起，创建一个跨平台的路径字符串。
const preloadPath = path.join(__dirname, 'preload.js')

//createWindow() 函数将页面加载到新的 BrowserWindow 实例中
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

//在应用准备就绪时调用函数 createWindow()，创建一个新的窗口并加载 index.html 文件。
app.whenReady().then(() => {
  // 通过 ipcRenderer.invoke 调用主进程中的 ping 处理程序
   ipcMain.handle('ping', () => 'pong')
  createWindow()
})

//Electron 的许多核心模块都是 Node.js 的事件触发器，遵循 Node.js 的异步事件驱动架构。
//  app 模块就是其中一个。

// 在 Electron 中，只有在 app 模块的 ready 事件（event）触发后才能创建 BrowserWindows 实例。
// 可以通过使用 app.whenReady() API 来监听此事件，并在其成功后调用 createWindow() 方法。

//应用中的每个页面都在一个单独的进程中运行，称这些进程为 渲染器 (renderer) 进程。
//渲染进程使用与常规Web开发相同的JavaScript API和工具


//当所有窗口都被关闭时，除非用户在 macOS 上明确按下 Cmd + Q，否则应用程序将继续运行。
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
//总结：Electron 程序是通过 npm 包创建的。 
// 将 Electron 依赖安装到 devDependencies ，然后在 package.json 中设置一个脚本来运行。

// 执行命令后，Electron 程序会运行在 package.json 文件的 main 字段设置的入口文件。
//  这个入口文件控制着 Electron 的主进程，后者运行于 Node.js 实例，
// 负责应用的生命周期、展示原生窗口、执行特殊操作和管理渲染进程。

// 渲染器进程(简称渲染器) 负责展示图形内容。 
// 可以将渲染的网页指向 web 地址或本地 HTML 文件。
//  渲染器和常规的网页行为很相似，访问的 web API 也相同。