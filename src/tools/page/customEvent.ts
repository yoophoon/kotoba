/** 调用DataSpace右键菜单事件 */
export const callTreeViewMenu = (anchorEl: Element, item: I_DataSpaceMenuContext['item']) => {
  const event = new CustomEvent<WindowEventMap['callTreeViewMenu']['detail']>('callTreeViewMenu', {
    detail: {
      anchorEl: anchorEl,
      item,
    }
  })
  window.dispatchEvent(event)
}

/** 更新DataSpace视图事件 */
export const callTreeViewUpdate = (updateExpansion: boolean=false) =>{
  const event = new CustomEvent<WindowEventMap['callTreeViewUpdate']['detail']>('callTreeViewUpdate', {
    detail: {
      updateExpansion,
    }
  })
  window.dispatchEvent(event)
}

/** 显示ItemData事件 exclude<T_TreeItem['type'],'user'|'error'> */
export const callDataPresentation = (itemId:string) =>{
  const event = new CustomEvent<WindowEventMap['callDataPresentation']['detail']>('callDataPresentation', {
    detail: {
      itemId,
    }
  })
  window.dispatchEvent(event)
}