import { Box, Button, Dialog, DialogActions, DialogTitle, FormControlLabel, FormLabel, Radio, RadioGroup, styled } from "@mui/material";
import { forwardRef, useImperativeHandle, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { itemsMap, appTopLevel } from "../getInitData";
import CompostIcon from '@mui/icons-material/Compost';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { getTreeViewContext } from "../../App";

interface I_MenuRenameItemProps {
  targetItemId: string,
}

export const MenuRenameItem = forwardRef(({ targetItemId }: I_MenuRenameItemProps,ref) =>{
  /** 父组件 */
  useImperativeHandle(ref, (): I_DataSpaceMenuRenameItemForwardRef => ({
    setRenameItemContext: (renameItemContext: I_MenuRenameItemContext) => {
      setRenameItemContext(renameItemContext)
    }
  }))

  /** 重命名项上下文信息 */
  const [renameItemContext, setRenameItemContext] = useState<I_MenuRenameItemContext>({ open: false, text: ''})

  /** 输入新项名称，根据 newItemContext 检查新项是否有效 */
  let nameDebounceTimer = useRef<NodeJS.Timeout>(null)

  const [checkNameContext, setCheckNameContext] = useState({
    checking: false,
    result: false,
  })

  const startCheckItemName = () => {
    if (checkNameContext.checking)
      return
    setCheckNameContext({ checking: true, result: false })
  }

  const checkItemName = (label: string) => {
    if (label.length === 0)
      return false
    const currentParentTreeItem = itemsMap.get(targetItemId)?.parent
    let nameUseable = true
    if (currentParentTreeItem?.children) {
      currentParentTreeItem.children.forEach(item => {
        (item.label == label) && (item.type == itemsMap.get(targetItemId)?.type) && (nameUseable = false)
      })
    }
    return nameUseable
  }

  const handleInputItemName = (e: FormEvent<HTMLInputElement>) => {
    // 添加检查输入newItem的样式
    startCheckItemName()
    if (nameDebounceTimer.current)
      clearTimeout(nameDebounceTimer.current)
    const itemName = e.currentTarget.value
    nameDebounceTimer.current = setTimeout(() => {
      setRenameItemContext({ ...renameItemContext, text: itemName })
      checkItemName(itemName) ? setCheckNameContext({ checking: false, result: true }) : setCheckNameContext({ checking: false, result: false })
    }, 200);
  }

  const handleConfirmNewItem = () => {
    itemsMap.get(targetItemId)?.util.renameItem(targetItemId, renameItemContext.text)
    appTopLevel.focus = targetItemId
    // const treeviewUpdateEvent = new CustomEvent('callTreeViewUpdate',{})
    // window.dispatchEvent(treeviewUpdateEvent)
    handleNewItemDialogClose()
  }

  /**
   * 新建项对话框退出后状态恢复初始化
   */
  const handleNewItemDialogClose = () => {
    setRenameItemContext({ open: false, text: ''})
    setCheckNameContext({ checking: false, result: false })
  }

  return (<>
    <Dialog
      open={renameItemContext.open}
      onClose={handleNewItemDialogClose}
      aria-labelledby="renameItem"
      aria-describedby="rename for current item"
      sx={{
        [`& [aria-labelledby="renameItem"]`]: {
          padding: '1em'
        }
      }}
    >
      <NewItemOptioner>
        <NewItemOptionerLabel>新名称</NewItemOptionerLabel>
        <NewItemNameInput placeholder="输入新名称" defaultValue={renameItemContext.text} onInput={handleInputItemName} autoFocus onClick={e => e.currentTarget.focus()}></NewItemNameInput>
      </NewItemOptioner>

      <NewItemConfirmContainer>
        <Button onClick={handleConfirmNewItem} disabled={!checkNameContext.result} endIcon={<CheckingIcon checking={checkNameContext.checking} result={checkNameContext.result} />}> 确认 </Button>
      </NewItemConfirmContainer>
    </Dialog>
  </>
  )
})

const NewItemOptioner = styled(Box)(({ theme }) => ({
  border: `1px solid ${theme.palette.grey[400]}`,
  borderRadius: theme.shape.borderRadius,
  position: 'relative',
  marginTop: '1em',
  paddingLeft: theme.spacing(),
  overflow: 'visible',
}))

const NewItemOptionerLabel = styled(FormLabel)(({theme})=>({
  position: 'absolute',
  fontSize: theme.typography.fontSize,
  transform: 'translate(9px,-9px) scale(0.75)',
  background: theme.palette.background.paper
}))

const NewItemNameInput = styled('input')(({theme})=>({
  width: '100%',
  border: 'none',
  outline: 'none',
  fontSize: theme.typography.fontSize * 1.2,
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
}))

const NewItemConfirmContainer = styled(DialogActions)(({theme})=>({
  justifyContent:'center'
}))

interface I_CheckingIconProps {
  checking: boolean,
  result: boolean,
}
const CheckingIcon = ({checking,result}:I_CheckingIconProps)=>{
  if(checking){
    return <CompostIcon/>
  }else if(!checking && result){
    return <CheckCircleOutlineIcon/>
  }else {
    return <ErrorOutlineIcon/>
  }
}