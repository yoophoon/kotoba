import { BrowserWindow, dialog, Menu, MenuItem, shell } from "electron";
import { configData, } from "../../tools/config";

import { PACKAGE_JSON } from "../../tools/package_json";

// import { Explorer } from "../../explorer";

export const MenuAtGithub = new MenuItem({
  label: '@Github',
  /// @ts-ignore
  // click: () => { shell.openExternal(PACKAGE_JSON.repository.url) },
  click: () => { 
    console.log(configData)
  },
  
  
})