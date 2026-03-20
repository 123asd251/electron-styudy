// Electron 的主进程是一个拥有着完全操作系统访问权限的 Node.js 环境。
// 还可以访问 Node.js 内置模块，以及任何通过 npm 安装的包

// 渲染进程默认跑在网页页面上，而并非 Node.js里。

// 为了将 Electron 的不同类型的进程桥接在一起，我们需要使用被称为 预加载 的特殊脚本


// .使用预加载脚本来增强渲染器
//     BrowserWindow 的预加载脚本运行在具有
//     HTML DOM 和 Node.js、Electron API 的有限子集访问权限的环境中.
//  info 预加载脚本沙盒化
//     从 Electron 20 开始，预加载脚本默认 沙盒化 ，不再拥有完整 Node.js 环境的访问权。
//     这意味着只拥有一个 polyfilled 的 require 函数，这个函数只能访问一组有限的 API。

//   可用api
//    1.Electron 模块 (渲染进程模块)
//    2.Node.js 模块(events、timers、url)
//    3.Polyfilled 的全局模块(Buffer、process、clearImmediate、setImmediate)

// 与 Chrome 扩展的内容脚本（Content Script）类似，预加载脚本在渲染器加载网页之前注入。
// 若要向渲染器添加需要权限才能访问的功能，您可以通过 contextBridge API 定义 global 对象。

// 通过将应用中的 Chrome、Node、Electron 版本号暴露至渲染器的预加载脚演示功能

// 1. 新建一个 preload.js 文件。该脚本通过 versions 这一全局变量，
//    将 Electron 的 process.versions 对象暴露给渲染器。
// 2. 在main.js文件创建win窗口时加载脚本：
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
// 3.然后可以写脚本使用预加载脚本中的对象，并把这个脚本引入html文件
    const information = document.getElementById('info')
    information.innerText = `本应用正在使用 Chrome (v${versions.chrome()}),
    Node.js (v${versions.node()}), 和 Electron (v${versions.electron()})`