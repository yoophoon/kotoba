import { callTreeViewUpdate } from "@tools/page/customEvent"
const configData = await window.kotoba.getConfigData()
const itemsMap = new Map<string, T_TreeItem|T_TopTreeItem>()



class TreeUtil implements I_TreeUtil {
  /**
   * 传入新项的名称的类型和名称以及其所属的父项确定新项是否为父项有效子项
   * @param parentItem 父元素项
   * @param newItemName 新元素项的名称(label)
   * @param newItemType 新元素想的类型(type)
   * @returns 布尔值确定新项是否能被创建  true: 新项可以被创建；false: 新项不能被创建(父元素存在同名同类型的子项)
   */
  private verifyName(parentItem: T_TreeItem|T_TopTreeItem|undefined, newItemName: string, newItemType: T_TreeItem['type']|T_TopTreeItem['type']|undefined) {
    if (!parentItem || !newItemType)
      return false
    let nameUseable = true
    parentItem.children?.forEach(item => {
      (item.label == newItemName) && (item.type == newItemType) && (nameUseable = false)
    })
    return nameUseable
  }

  /**
   * 
   * @param itemId 操作目标的 id
   * @param action 操作类型 'd(elete)': 删除[默认]；'r(ename)': 重命名；'a(dd)': 添加
   * //TODO 后面再实现 添加
   */
  private syncFavorite(itemId:string, action:'d'|'r'|'a'='d'){
    if(action=='d'){
      favoriteLevel.children?.filter((item, index, array) => {
        if(item.id==itemId)
          array.splice(index,1)
      })
    }
  }

  /**
   * 传入操作项的id、新建项及新建项层级标识符以将新项添加到操作项的同层级或子层级
   * @param itemId 操作项的id
   * @param newItem 新建项
   * @param level 确定新建项的层级，"sub": 作为操作项的子项被添加[默认]；"bro": 作为操作项的父项被添加
   * @returns 布尔值确定新项是否被添加成功  true: 新项被成功添加；false: 新项添加失败(父元素存在同名同类型的子项)
   */
  addItem(itemId: string, newItem: T_TreeItem, level?: "bro" | "sub") {
    const parentItem = level == 'sub' ? itemsMap.get(itemId) : itemsMap.get(itemId)?.parent
    if (!parentItem) {
      return false
    }

    // 检查同名
    if (!this.verifyName(parentItem, newItem.label, newItem.type))
      return false
    newItem.parent = parentItem
    itemsMap.set(newItem.id, newItem)
    newItem.util = treeUtil
    if(parentItem.children){
      parentItem.children.unshift(newItem)
      callTreeViewUpdate()
    }else{
      appTopLevel.expansion.push(parentItem.id)
      callTreeViewUpdate(true)
      parentItem.children = [newItem]
    }

    window.kotoba.addItem(newItem)
    return true
  }

  /**
   * 根据传入的 itemId 删除对应的项
   * @param itemId 删除项的id
   * @returns 布尔值确定传入id对应的项是否被成功删除
   */
  deleteItem(itemId: string) {
    const currentTreeItem = itemsMap.get(itemId)
    if (currentTreeItem?.parent && currentTreeItem?.parent.children) {
      currentTreeItem.parent.children.filter((item, index, array) => {
        if (item.id == itemId) {
          array.splice(index, 1)
          itemsMap.delete(itemId)
        }
      })
    }
    this.syncFavorite(itemId)
    callTreeViewUpdate()
    window.kotoba.deleteItem(currentTreeItem)
    return true
    // TODO 同步删除磁盘文件
  }

  /**
   * 将指定的 itemId 项重命名为传入的 newName
   * @param itemId 重命名项的id
   * @param newName 新名称
   * @returns 布尔值确定新名称是否被成功应用于 itemId 对应的项
   */
  renameItem(itemId: string, newName: string) {
    const currentTreeItem = itemsMap.get(itemId)
    if(!this.verifyName(currentTreeItem?.parent, newName, currentTreeItem?.type))
      return false
    if (currentTreeItem) {
      window.kotoba.renameItem({...currentTreeItem},{...currentTreeItem, label: newName})
      currentTreeItem.label = newName
      callTreeViewUpdate()
      return true
    } else {
      return false
    }
  }
}

const treeUtil:I_TreeUtil = new TreeUtil()

async function getItemsTree(path:string[]=[configData.user.current]):Promise<T_TreeItem[]>{
  const subItems:I_CollectionItem[] = await window.kotoba.getSubItems(path)
  if(subItems.length == 0)
    return []
  const itemsTree = []
  for(const item of subItems){
    const itemBase = {
      id: item.id,
      type: item.type,
      date: item.date,
      util: treeUtil,
    }
    if(item.type == 'dir'){
      const children = await getItemsTree(item.path)
      const node:T_TreeItem = {
        ...itemBase,
        label: item.title,
        children,
      }
      itemsTree.push(node)
      itemsMap.set(node.id, node)
      node.children?.forEach((child:T_TreeItem) => {
        child.parent = node
      })
    } else {
      const node:T_TreeItem = {
        ...itemBase,
        label: item.title,
      }
      itemsTree.push(node)
      itemsMap.set(node.id, node)
    }
  }

  return itemsTree
}

const itemsTree = await getItemsTree()

// 将用户作为itemsTree的顶层加入
const userLevel:T_TopTreeItem={
  id: configData.user.current,
  label: configData.user.current,
  children: itemsTree,
  type: 'user',
  focus:'',
  expansion:[],
  date: new Date(),
  util: treeUtil,
}
itemsTree.forEach(item=>{
  item.parent=userLevel
})

itemsMap.set(configData.user.current, userLevel)

const favoriteLevel: T_TopTreeItem = {
  id: crypto.randomUUID(),
  label: '收藏',
  children: [],
  type: 'favorite',
  focus:'',
  expansion:[],
  date: new Date(),
  util: treeUtil,
}

const recentlyLevel: T_TopTreeItem = {
  id: crypto.randomUUID(),
  label: '最近',
  children: [],
  type: 'recently',
  focus:'',
  expansion:[],
  date: new Date(),
  util: treeUtil,
}

const appTopLevel:T_TopTreeItem = {
  id: crypto.randomUUID(),
  label: 'TopLevel',
  children: [ recentlyLevel, favoriteLevel, userLevel, ],
  type: 'user',
  date: new Date(),
  util: treeUtil,
  expansion: [],
  focus: '',
}

console.log(itemsMap)
console.log(itemsTree)

export { itemsTree, itemsMap, treeUtil, configData, userLevel, appTopLevel }