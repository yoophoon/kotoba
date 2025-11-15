/** www.hitokoto.cn */
interface I_HitokotoData{
  hitokoto: string,
  from?: string,
  from_who?: string,
}

interface I_Config{
  user:{
    /** current用户应该存在 users 数组中 */
    current: string,
    users: string[],
  },
  dir: {
    /** 仅用作索引数据，而非定义app根目录，程序首次运行会替换该值 */
    appRoot: string,
    /** 仅用作索引数据，而非定义数据目录，位置相对于根目录 */
    dataRoot: 'data',
    /** 仅用作索引静态资源，而非定义静态资源目录，位置相对于根目录 */
    asset: 'public',
  },
  file:{
    // appRoot/dataRoot/config.json
    /** 仅用于索引数据，而非定义配置文件 */
    configFile: 'config.json',
    // appRoot/dataRoot/user/**/config.json
    /** 仅用于索引数据，而非定义数据文件*/
    dataFile: 'data.json',
    // appRoot/dataRoot/user/index.json
    /** 仅用于索引数据，而非定义数据文件 */
    userFile: 'index.json',
  },
  general:{
    /**  */
    // favoriteNum: number,
    /** 最近打开项的数量 默认设置5个，新打开项覆盖后打开项 */
    recentlyNum: number,
  }
}

declare interface Window {
  kotoba: {
    /**
     * 获取 app 配置
     * @returns app 配置
     */
    getConfigData: () => I_Config
    /**
     * 更新数据
     * @param data 更新数据
     * @returns void 
     */
    updateConfigData: (...data: any[]) => void
    /**
     * 获取数据，如果参数为空则应该索引用户根目录的数据即顶层数据
     * @param path 数据路径，相对于具体用户根目录
     * @returns 返回数据
     */
    getItemData: (...path: any[]) => T_ItemData
    /**
     * 传入用于更新的ItemData
     * @param itemData 用于更新的itemData
     * @returns void
     */
    updateItemData:(...itemData: any[]) => void
    getSubItems: (...path: any[]) => I_CollectionItem[]
    addItem: (...path: any[])=> void
    deleteItem: (...path: any[])=> void
    renameItem: (...path: any[])=> void
    /** 重启 app指令 */
    relanuchApp: ()=> void,
  }
}

interface I_TreeViewContext {
  setItemTree: React.Dispatch<React.SetStateAction<T_TopTreeItem>>,
}