import { app, type IpcMainInvokeEvent } from "electron"
import { Config, configData } from "../tools/config"
import { Explorer } from "../tools/explorer"
import { join } from "path"
import { compareDeep } from "../tools/comparedeep"


// let configDataCache = configData


// const bridges = {
//   config:{
//     getConfigData:{
//       channel:{
//         name: 'getConfigData',
//         action: ()=> compareDeep(configData, configDataCache)?configData:configDataCache
//       }
//     },
//     updateConfig:{
//       channel:{
//         name: 'updateConfig',
//         action: (event:IpcMainInvokeEvent, newConfigData:I_Config)=> {
//           configDataCache = newConfigData
//           Config.update(newConfigData)
//         }
//       }
//     }
//   }
// }
type T_Channel<T>= {
  [K in keyof T]:{
    name: K,
    action: T[K],
  }
}

const channels:T_Channel<Window['kotoba']> = {
  getConfigData:{
    name: 'getConfigData',
    action: ()=> configData
  },
  updateConfigData: {
    name: 'updateConfigData',
    action: (event:IpcMainInvokeEvent, newConfigData:I_Config)=> {
      Config.update(newConfigData)
    }
  },
  getItemData:{
    name: 'getItemData',
    action: (event:IpcMainInvokeEvent, path: string[])=> {
      const explorer = new Explorer(path)
      return explorer.getItemData()
    }
  },
  updateItemData:{
    name: 'updateItemData',
    action: (event:IpcMainInvokeEvent, path:string[], newItemData:T_ItemData )=>{
      const explorer = new Explorer(path)
      console.log(newItemData)
      explorer.updateItemData(newItemData)
    }
  },
  getSubItems:{
    name: 'getSubItems',
    action: (event:IpcMainInvokeEvent, path: string[])=>{
      const explorer = new Explorer(path)
      return explorer.getSubItems()
    }
  },
  addItem:{
    name: 'addItem',
    action: (event:IpcMainInvokeEvent, newItem:I_CollectionItem)=>{
      Explorer.addItem(newItem)
    }
  },
  deleteItem:{
    name: 'deleteItem',
    action: (event:IpcMainInvokeEvent, deleteItem:I_CollectionItem)=>{
      Explorer.deleteItem(deleteItem)
    }
  },
  renameItem:{
    name: 'renameItem',
    action: (event:IpcMainInvokeEvent, oldItem:I_CollectionItem, newItem:I_CollectionItem)=>{
      Explorer.renameItem(oldItem, newItem)
    }
  },
  relanuchApp:{
    name: 'relanuchApp',
    action: ()=>{
      app.relaunch({ args: process.argv.slice(1).concat(['--relaunch']) })
      app.exit(0)
    }
  }
}

export { channels }