// Electron Forge 是一个处理 Electron 应用程序打包与分发的一体化工具
// 在工具底层，它将许多现有的 Electron 工具
//  (例如 @electron/packager、 @electron/osx-sign、electron-winstaller 等) 组合到一起，
// 因此不必费心处理不同系统的打包工作。

// 1.安装 Electron Forge
    // npm install --save-dev @electron-forge/cli
    // npx electron-forge import
// 2.打包应用程序
    // npm run make
// 3.分发应用程序
    // npm run publish

//代码签名
// 代码签名是交付桌面应用程序的重要组成部分，
// 并且它对于应用程序的自动更新功能 (将会在教程最后部分讲解) 来说是必需的
// 代码签名是一个数字签名，证明应用程序的发布者身份，并且表明应用程序没有被篡改过。
// 代码签名对于 macOS 和 Windows 来说都是必需的，
// 因为它们都使用 Gatekeeper 和 SmartScreen 等安全功能来保护用户免受恶意软件的侵害。
