import fs from 'fs'
import path from 'path'
import { configData } from './config'
import { randomUUID } from 'crypto'

export class Explorer {
  /** 当前 explorer 指向的数据 */
  public dataRoot: string[]
  public subItems: I_CollectionItem[]
  

  /**
   * 
   * @param dataRoot 需要是相对 data 的各层级数组，注意数据文件记录的路径应该是相对路径
   * @returns 
   */
  constructor(targetDir: string[]) {
    this.dataRoot = targetDir
    const subDir = fs.readdirSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...targetDir))
    this.subItems = handleSubDir(targetDir, subDir)
  }

  getItemData():T_ItemData{
    if (!fs.existsSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...this.dataRoot, configData.file.dataFile))){
      console.log(this)
      return {
        id: 'error',
        title: 'error',
        date: new Date(),
        type: 'error',
        path: [],
      }
    }else {
        return JSON.parse(fs.readFileSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...this.dataRoot, configData.file.dataFile),'utf8'))
      }
  }

  updateItemData(newItemData:T_ItemData){
    const targetPath = path.join(configData.dir.appRoot, configData.dir.dataRoot, ...this.dataRoot, configData.file.dataFile)
    fs.writeFileSync(targetPath, JSON.stringify(newItemData),'utf8')
  }

  getSubItems(){
    return this.subItems
  }

  static addItem(subItems:I_CollectionItem){
    fs.mkdirSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...subItems.path),{ recursive: true})
    if(subItems.type=='dir')
      return
    fs.writeFileSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...subItems.path, configData.file.dataFile),JSON.stringify(subItems),'utf8')
  }

  static deleteItem(items:I_CollectionItem){
    fs.rmSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...items.path),{recursive: true,force: true})
  }

  static renameItem(oldItem:I_CollectionItem, newItem:I_CollectionItem){
    if (oldItem.type == 'dir') {
      const oldName = path.join(configData.dir.appRoot, configData.dir.dataRoot, ...oldItem.path)
      const newName = path.join(configData.dir.appRoot, configData.dir.dataRoot, ...newItem.path)
      console.log(oldName, newName)
      fs.renameSync( oldName, newName )
    }else {
      const filePath = path.join(configData.dir.appRoot, configData.dir.dataRoot, ...oldItem.path, configData.file.dataFile)
      const itemData: T_ItemData = JSON.parse(fs.readFileSync(filePath, 'utf8'))
      itemData.title = newItem.title
      fs.writeFileSync(filePath, JSON.stringify(itemData), 'utf8')
    }
  }
}

/**
 * 获取当前目录下的子目录信息，如果子目录存在 data.json 文件，则判定子目录为 T_ItemData 目录
 * @param currentPath 要处的数据目录基于 data 目录的相对位置的各层级数组
 * @param subDir 目录下的子目录
 * @returns 子目录的信息
 */
function handleSubDir(currentPath:string[], subDir:string[]){
  const subItems:I_CollectionItem[] = []
  console.log(subDir)
  subDir.forEach(dir=>{
    // 目录层级文件而非数据目录
    if(!fs.existsSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...currentPath, dir, configData.file.dataFile))){
      subItems.push({
        id: randomUUID(),
        type: 'dir',
        title: dir,
        path: [...currentPath, dir],
        date: new Date()
      })
    } else {
      const itemData:T_ItemData = JSON.parse(fs.readFileSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, ...currentPath, dir, configData.file.dataFile),'utf8'))
      subItems.push({
        id: itemData.id,
        type: itemData.type,
        title: itemData.title,
        path: [...currentPath, dir],
        date: itemData.date
      })
    }
  })
  return subItems
}

const explorer = new Explorer([])