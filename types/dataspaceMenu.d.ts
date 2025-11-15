interface I_DataSpaceMenuContext {
  anchorEl: null | Element,
  open: boolean,
  item: T_TreeItem|T_TopTreeItem,
}

interface I_DataSpaceMenuForwardRef {
  setMenuContext: (context: I_DataSpaceMenuContext) => void,
}

/** 新建项的上下文状态信息 */
interface I_MenuNewItemContext {
  open: boolean,
  type: T_ItemType,
  level: 'bro'|'sub',
  label: string,
}

interface I_DataSpaceMenuNewItemForwardRef {
  setNewItemContext: (newItemContext: I_MenuNewItemContext)=>void,
}

/** 删除项的上下文状态信息 */
interface I_MenuDeleteItemContext {
  open: boolean,
}

interface I_DataSpaceMenuDeleteItemForwardRef {
  setDeleteItemContext: (deleteItemContext: I_MenuDeleteItemContext)=>void,
}

/** 重命名项的上下文状态信息 */
interface I_MenuRenameItemContext {
  open: boolean,
  text: string,
}

interface I_DataSpaceMenuRenameItemForwardRef {
  setRenameItemContext: (renameItemContext: I_MenuRenameItemContext)=>void,
}