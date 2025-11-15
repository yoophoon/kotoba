import { Box, Button, ClickAwayListener, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, FormControlLabel, FormLabel, Popover, Popper, Radio, RadioGroup, Stack, styled, TextField, Typography } from "@mui/material";
import { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import DriveFileRenameOutlineOutlinedIcon from '@mui/icons-material/DriveFileRenameOutlineOutlined';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import { itemsMap, itemsTree, appTopLevel } from "../getInitData";
import type { TreeViewPublicAPI, UseTreeViewExpansionSignature, UseTreeViewFocusSignature, UseTreeViewItemsSignature, UseTreeViewKeyboardNavigationSignature, UseTreeViewLabelSignature, UseTreeViewSelectionSignature } from "@mui/x-tree-view/internals";
import { MenuNewItem } from "./newItem";
import { MenuDeleteItem } from "./deleteItem";
import { handleDisable } from './_tools'
import { MenuRenameItem } from "./renameItem";

export const DataSpaceMenu = memo(() => {
  const handleTreeViewMenu = (e: WindowEventMap['callTreeViewMenu']) => setMenuContext({ ...e.detail, open: true, })
  
    /** 初始化 */
    useEffect(()=>{
      window.addEventListener('callTreeViewMenu', handleTreeViewMenu)
      return ()=>{
        window.removeEventListener('callTreeViewMenu', handleTreeViewMenu)
      }
    },[])

  /** 子组件 */
  const menuNewItemRef = useRef<I_DataSpaceMenuNewItemForwardRef | null>(null)
  const menuDeleteItemRef = useRef<I_DataSpaceMenuDeleteItemForwardRef | null>(null)
  const menuRenameItemRef = useRef<I_DataSpaceMenuRenameItemForwardRef | null>(null)

  /** 当前组件 */
  /** menuContext 用于外层组件调用并打开菜单，组件内部不对该状态进行设置，仅读取 */
  const [menuContext, setMenuContext] = useState<I_DataSpaceMenuContext>({ open: false, anchorEl: null, item: appTopLevel })

  /** 用于关闭菜单用 */
  const handleClickAway = () => setMenuContext({ ...menuContext, anchorEl: null, open: false, })

  /** 新建项菜单: 关闭菜单后呼出新建项面板 */
  const handleAddItem = () => {
    handleClickAway()
    menuNewItemRef.current?.setNewItemContext({ label: '', type: 'dir', level: 'sub', open: true, })
  }

  /** 删除项菜单: 关闭菜单后呼出确认删除面板 */
  const handleDeleteItemMenu = () => {
    handleClickAway()
    menuDeleteItemRef.current?.setDeleteItemContext({ open: true })
  }

  const handleRenameItemMenu = () => {
    handleClickAway()
    menuRenameItemRef.current?.setRenameItemContext({ open: true, text: menuContext.item.label})
  }
  return (<>
    {/* MenuPanel */}
    <ClickAwayListener onClickAway={handleClickAway}>
      <Popper
        id="simple-popper"
        open={menuContext.open}
        anchorEl={menuContext.anchorEl}
        placement="right-start"
      >
        <Stack sx={(theme) => ({ background: `${theme.palette.background.paper}`, border: `1px solid ${theme.palette.primary.main}` })}>
          <Button disabled={handleDisable('newItem', menuContext.item?.type)} onClick={handleAddItem} startIcon={<AddBoxOutlinedIcon />}><MenuItemText>新建</MenuItemText></Button>
          <Button disabled={handleDisable('deleteItem', menuContext.item?.type)} onClick={handleDeleteItemMenu} startIcon={<DeleteForeverOutlinedIcon />}><MenuItemText>删除</MenuItemText></Button>
          <Button disabled={handleDisable('renameItem', menuContext.item?.type)} onClick={handleRenameItemMenu} startIcon={<DriveFileRenameOutlineOutlinedIcon />}><MenuItemText>重命名</MenuItemText></Button>
        </Stack>
      </Popper>
    </ClickAwayListener>
    {/* MenuItemPanel */}
    <MenuNewItem targetItemId={menuContext.item.id} targetItemType={menuContext.item?.type} ref={menuNewItemRef}></MenuNewItem>
    <MenuDeleteItem targetId={menuContext.item.id} ref={menuDeleteItemRef}></MenuDeleteItem>
    <MenuRenameItem targetItemId={menuContext.item.id} ref={menuRenameItemRef}></MenuRenameItem>
  </>
  )
})

const MenuItemText = styled(Box)(({ theme }) => ({
  textAlign: 'left',
  width: '4em'
}))