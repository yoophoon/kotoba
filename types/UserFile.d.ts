//TODO 应用UserData
interface UserData {
  //TODO path2id  这个好像只能遍历TreeView实现了
  //TODO id2path  这个好实现，每项已经把原始数据挂载上去了直接去原始数据的路径就好
  // 当前选择的项
  currentSelect: string,
  // 收藏项，treeItem.id 数组 仅收藏非文件夹类型的内容
  favorite: T_TreeItem['id'][],
  // 展开项, 需要根据路径得出id
  expansioned: string[][],
  /** 记录itemData页面实战显示detail信息，仅作记录不参与驱动页面 */
  showDetail: T_TreeItem['id'][],
  // 最近打开项
  //TODO 记录长度在configData里面配置
  recent: T_TreeItem['id'][]
}