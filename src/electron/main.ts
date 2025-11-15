import './menu/menu'
import './contextBridge/mainWorld'

import { app, BrowserWindow } from 'electron'
import path from 'node:path'
import { configData } from './tools/config';
import { PACKAGE_JSON } from './tools/package_json';

const indexHtml = path.join(configData.dir.appRoot,"dist", "index.html")
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    title: PACKAGE_JSON.name + '-' + configData.user.current,
    webPreferences:{
      // 集成node
      // nodeIntegration: true,
      // contextIsolation: false,
      sandbox: false,
      // webSecurity: false,
      preload:path.join(import.meta.dirname, PACKAGE_JSON.electron.preload)
    }
  })

  
  // console.log(import.meta.filename, "process.env.MODE", process.env.MODE)
  // console.log(import.meta.filename, PACKAGE_JSON.host as string + PACKAGE_JSON.port)
  if ( process.env.MODE == 'DEV' || import.meta.env.DEV) {
    /// @ts-ignore
    win.loadURL('http://'+ PACKAGE_JSON.viteConfig.server.host + ':' + PACKAGE_JSON.viteConfig.server.port + PACKAGE_JSON.viteConfig.server.open);
    win.webContents.openDevTools();
  } else {
    win.loadFile(indexHtml);
  }
}

app.whenReady().then(() => {
  createWindow()
})
