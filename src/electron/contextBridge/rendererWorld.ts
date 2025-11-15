import {ipcMain, contextBridge, ipcRenderer } from "electron";


// imported by rendererWord

type T_WKotoba<T>= {
  [K in keyof T]: T[K] extends (...args: any[]) => any
    ? (...args: Parameters<T[K]>) => Promise<ReturnType<T[K]>>
    : never
}

const WINDOW_KOTOBA: T_WKotoba<Window['kotoba']> = {

  
  getConfigData: ():Promise<I_Config>=> {
    return ipcRenderer.invoke('getConfigData')
  },

  
  updateConfigData: (configData:I_Config)=> {
    return ipcRenderer.invoke('updateConfigData', configData)
  },


  getItemData: (path:string[]):Promise<T_ItemData>=> {
    return ipcRenderer.invoke('getItemData', path)
  },

  updateItemData: (path:string[],newItemData:T_ItemData)=> {
    console.log(newItemData)
    return ipcRenderer.invoke('updateItemData', path, newItemData)
  },

  getSubItems: (path:string[]):Promise<I_CollectionItem[]>=> {
    return ipcRenderer.invoke('getSubItems', path)
  },

  addItem: (newItem:T_TreeItem)=>{
    const newCollectionItem = TreeItem2CollectionItem(newItem)
    return ipcRenderer.invoke('addItem', newCollectionItem)
  },
  
  deleteItem: (deleteItem:T_TreeItem)=>{
    const deleteCollectionItem = TreeItem2CollectionItem(deleteItem)
    return ipcRenderer.invoke('deleteItem', deleteCollectionItem)
  },

  renameItem: (oldItem:T_TreeItem,newItem:T_TreeItem)=>{
    const oldCollectionItem = TreeItem2CollectionItem(oldItem)
    const newCollectionItem = TreeItem2CollectionItem(newItem)
    console.log(oldCollectionItem,newCollectionItem)
    return ipcRenderer.invoke('renameItem', oldCollectionItem, newCollectionItem)
  },

  relanuchApp: ()=> {
    return ipcRenderer.invoke('relanuchApp')
  },
}
contextBridge.exposeInMainWorld('kotoba', WINDOW_KOTOBA)

/**
 * 提供一个treeItem，返回该treeItem的路径  
 * 注意: 文件夹的路径直接由各层级名称确定  
 *       其他的路径最后一级会被改为treeItem.id, 因为可能会有同名的word、sentence或article
 * @param treeItem treeitem的数据
 * @returns 路径数组
 */
function getTreeItemPath(treeItem:T_TreeItem):I_CollectionItem['path']{
  let parentItem = treeItem.parent
  let path = [treeItem.type == 'dir' ? treeItem.label : treeItem.id]
  while (parentItem && parentItem?.type !== 'user') {
    path.unshift(parentItem.label)
    parentItem = parentItem.parent
  }
  parentItem && path.unshift(parentItem.label)
  return path
}

/**
 * 提供一个treeItem，根据该treeItem创建并返回collectionItem
 * @param treeItem treeItem的数据
 * @returns 集合项
 */
function TreeItem2CollectionItem(treeItem:T_TreeItem):I_CollectionItem{
  return {
    id: treeItem.id,
      title: treeItem.label,
      type: treeItem.type,
      date: treeItem.date,
      path: getTreeItemPath(treeItem)
  }
}