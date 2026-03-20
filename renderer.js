const information = document.getElementById('info')
information.innerText = `本应用正在使用 Chrome (v${window.versions.chrome()}),Node.js (v${window.versions.node()}), 和 Electron (v${window.versions.electron()})`


const func = async () => {
// 通过 ipcRenderer.invoke 调用主进程中的 ping 处理程序
  const response = await window.versions.ping()
  console.log(response) // 打印 'pong'
}

func()