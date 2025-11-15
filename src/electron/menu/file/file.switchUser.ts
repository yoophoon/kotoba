import { app, BrowserWindow, dialog, Menu, MenuItem } from "electron";
import { Config, configData,  } from "../../tools/config";
import { PACKAGE_JSON } from "../../tools/package_json";
import { join } from "path";
// import { Explorer } from "../../explorer";

export const MenuSwitchUser = new Menu()

configData.user.users.forEach(user => {
  MenuSwitchUser.append(
    new MenuItem({
      type: 'radio',
      label: user,
      checked: configData.user.current == user,
      click:()=>{
        switchUser(user)
      }
  }))
})

MenuSwitchUser.append(new MenuItem({ type: "separator" }))
MenuSwitchUser.append(new MenuItem({
  label: '管理用户',
  click(menuItem, window, event) {
    createWindow(window)
  },
}))
/**
 * 
 * @param window 父窗口
 */
const createWindow = (parent: Electron.BaseWindow|undefined) => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    title: PACKAGE_JSON.name + '-' + configData.user.current,
    modal: true,
    parent: parent,
    webPreferences:{
      // 集成node
      // nodeIntegration: true,
      // contextIsolation: false,
      sandbox: false,
      preload: join(import.meta.dirname, PACKAGE_JSON.electron.preload)
    }
  })

  win.menuBarVisible= false
  if (process.env.MODE=='DEV' || process.env.VITE_DEV_SERVER_URL) {
    win.loadURL('http://' + PACKAGE_JSON.viteConfig.server.host + ':' + PACKAGE_JSON.viteConfig.server.port +PACKAGE_JSON.viteConfig.server.userManager);
    // 打开控制台
    win.webContents.openDevTools();
  } else {
    // console.log('current in production')
    // win.loadFile(indexHtml);
  }
}

/**
 * 切换用户时重启程序，如果切换当前用户则不做处理
 * vite-plugin-electron 开发时会因为切换用户导致开发服务器宕机，但这应该是正常行为，因为原程序退出导致vite-plugin-electron认为开发中止
 * 使用 electron-forge+nodemon 独立操作则不会这样
 * @param user 切换的用户
 * @returns 
 */
function switchUser(user:string){
  if(configData.user.current == user)
    return
  //TODO: 需要查询用户修改数据，并确定是否放弃修改内容
  console.log(configData)
  configData.user.current = user
  console.log(configData)
  Config.update( configData )
  console.log(configData)
  app.relaunch({ args: process.argv.slice(1).concat(['--relaunch']) })
  app.exit(0)
}