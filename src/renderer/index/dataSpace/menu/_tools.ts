/** 一些该禁止的按钮 */
type T_Button = 'newItem' | 'deleteItem' | 'renameItem' | 'typeDir' | 'typeWord' | 'typeSentence' | 'typeArticle' | 'levelBro' | 'levelSub'
export const handleDisable = (buttomType: T_Button, itemType?: T_TopTreeItem['type']) => {
  if (!itemType)
    return true
  const noNewItem: T_TopTreeItem['type'][] = ['recently', 'favorite', 'word', 'sentence', 'article']
  const noDeleteItem: T_TopTreeItem['type'][] = ['user', 'favorite', 'recently']
  const noRenameItem: T_TopTreeItem['type'][] = ['user', 'favorite', 'recently']
  const noLevelBroItem: T_TopTreeItem['type'][] = ['user']
  switch (buttomType) {
    case 'newItem':
      return noNewItem.includes(itemType)
    case 'deleteItem':
      return noDeleteItem.includes(itemType)
    case 'renameItem':
      return noRenameItem.includes(itemType)
    case 'levelBro':
      return noLevelBroItem.includes(itemType)
    default:
      return false
  }
}