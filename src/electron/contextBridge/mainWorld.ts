// import { ipcChannels } from "./bridges";
import { ipcMain, ipcRenderer } from "electron";
import { Config } from "../tools/config";

import { channels } from "./bridges";


function registerAllChannels(channels:Object){
  for(let channel of Object.values(channels)){
    ipcMain.handle(channel.name, channel.action)
  }
}

registerAllChannels(channels)