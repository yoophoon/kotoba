import { Box, Button, ClickAwayListener, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, FormControlLabel, FormLabel, Popover, Popper, Radio, RadioGroup, Stack, styled, TextField, Typography } from "@mui/material";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";
import { itemsMap, itemsTree, appTopLevel } from "../getInitData";

interface I_MenuDeleteItemProps {
  targetId: string,
}

export const MenuDeleteItem = forwardRef(({ targetId }: I_MenuDeleteItemProps, ref) => {
  /** 父组件 */
  useImperativeHandle(ref, (): I_DataSpaceMenuDeleteItemForwardRef => ({
    setDeleteItemContext: (newItemContext: I_MenuDeleteItemContext) => {
      setDeleteMenuContext(newItemContext)
    }
  }))

  const [deleteMenuContext, setDeleteMenuContext] = useState({
    open: false,
  })

  /** 处理确认删除目标项事件 */
  const handleDeleteDialogConfirm = () => {
    const currentTreeItem = itemsMap.get(targetId)
    currentTreeItem?.util.deleteItem(targetId)
    appTopLevel.focus = currentTreeItem?.parent?.id ?? appTopLevel.children[2].id
    // const treeviewUpdateEvent = new CustomEvent('callTreeViewUpdate',{})
    // window.dispatchEvent(treeviewUpdateEvent)
    setDeleteMenuContext({ open: false, })
  }

  /** 根据目标项类型返回不同的文本 */
  const getDeleteItemInfo = () => {
    const currentTreeItem = itemsMap.get(targetId)
    switch (currentTreeItem?.type) {
      case 'dir':
        return `确认删除${currentTreeItem.label}目录，本次操作将会删除该目录及目录下的所有数据！！！`
      case 'word':
        return `确认删除单词${currentTreeItem.label}`
      case 'sentence':
        return `确认删除句子${currentTreeItem.label}`
      case 'article':
        return `确认删除文章文章${currentTreeItem.label}`
    }
  }

  return (
    <Dialog
      open={deleteMenuContext.open}
      onClose={() => setDeleteMenuContext({ open: false, })}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="deleteItem-Confirm">
        kotoba
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {getDeleteItemInfo()}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleDeleteDialogConfirm}>确认</Button>
        <Button onClick={() => setDeleteMenuContext({ open: false, })} autoFocus>
          取消
        </Button>
      </DialogActions>
    </Dialog>
  )
})