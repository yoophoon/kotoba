import { Box, Button, Dialog, DialogActions, DialogTitle, FormControlLabel, FormLabel, Radio, RadioGroup, styled } from "@mui/material";
import { forwardRef, useImperativeHandle, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { itemsMap, appTopLevel } from "../getInitData";
import CompostIcon from '@mui/icons-material/Compost';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { getTreeViewContext } from "../../App";
import { handleDisable } from "./_tools";

interface I_MenuNewItemProps {
  targetItemId: string,
  targetItemType: T_TopTreeItem['type'],
}



export const MenuNewItem = forwardRef(({ targetItemId, targetItemType }: I_MenuNewItemProps,ref) =>{
  /** 父组件 */
  useImperativeHandle(ref, (): I_DataSpaceMenuNewItemForwardRef => ({
    setNewItemContext: (newItemContext: I_MenuNewItemContext) => {
      setNewItemContext(newItemContext)
    }
  }))

  /** 新建项上下文信息 */
  const [newItemContext, setNewItemContext] = useState<I_MenuNewItemContext>({
    open: false,
    type: 'dir',
    level: 'sub',
    label: '新建目录',
  })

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
    const currentParentTreeItem = newItemContext.level == 'sub' ? itemsMap.get(targetItemId) : itemsMap.get(targetItemId)?.parent
    let nameUseable = true
    if (currentParentTreeItem?.children) {
      currentParentTreeItem.children.forEach(item => {
        (item.label == label) && (item.type == newItemContext.type) && (nameUseable = false)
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
      setNewItemContext({ ...newItemContext, label: itemName })
      checkItemName(itemName) ? setCheckNameContext({ checking: false, result: true }) : setCheckNameContext({ checking: false, result: false })
    }, 200);
  }

  const handleSelecItemType = (e: ChangeEvent<HTMLInputElement>, value: string) => {
    startCheckItemName()
    if (nameDebounceTimer.current)
      clearTimeout(nameDebounceTimer.current)
    const itemName = newItemContext.label
    nameDebounceTimer.current = setTimeout(() => {
      setNewItemContext({ ...newItemContext, type: value as T_ItemType })
      checkItemName(itemName) ? setCheckNameContext({ checking: false, result: true }) : setCheckNameContext({ checking: false, result: false })
    }, 200);
  }

  const handleSelecItemLevel = (e: ChangeEvent<HTMLInputElement>, value: string) => {
    startCheckItemName()
    if (nameDebounceTimer.current)
      clearTimeout(nameDebounceTimer.current)
    const itemName = newItemContext.label
    nameDebounceTimer.current = setTimeout(() => {
      setNewItemContext({ ...newItemContext, level: value as I_MenuNewItemContext['level'] })
      checkItemName(itemName) ? setCheckNameContext({ checking: false, result: true }) : setCheckNameContext({ checking: false, result: false })
    }, 200);
  }

  const handleConfirmNewItem = () => {
    console.log(newItemContext)
    const newItemID = crypto.randomUUID()
    itemsMap.get(targetItemId)?.util.addItem(targetItemId, {
      id: newItemID,
      label: newItemContext.label,
      type: newItemContext.type,
      date: new Date(),
      util: appTopLevel.util
    }, newItemContext.level)
    appTopLevel.focus = newItemID

    // const treeviewUpdateEvent = new CustomEvent('callTreeViewUpdate',{
    //   detail:{
    //     updateExpansion: itemsMap.get(targetItemId)?.children?.length==0||itemsMap.get(targetItemId)?.children == undefined
    //   }
    // })
    // window.dispatchEvent(treeviewUpdateEvent)
    handleNewItemDialogClose()
  }

  /**
   * 新建项对话框退出后状态恢复初始化
   */
  const handleNewItemDialogClose = () => {
    setNewItemContext({ ...newItemContext, label: '', type: 'dir', level: 'sub', open: false, })
    setCheckNameContext({ checking: false, result: false })
  }

  return (<>
    <Dialog
      open={newItemContext.open}
      onClose={handleNewItemDialogClose}
      aria-labelledby="newItem"
      aria-describedby="create a new child item or a brother item of current item"
      sx={{
        [`& [aria-labelledby="newItem"]`]: {
          padding: '1em'
        }
      }}
    >
      <DialogTitle id="alert-dialog-title" textAlign={'center'}>{"新建"}</DialogTitle>
      <NewItemOptioner>
        <NewItemOptionerLabel>新建项名称</NewItemOptionerLabel>
        <NewItemNameInput placeholder="输入项目名称" onInput={handleInputItemName} autoFocus onClick={e => e.currentTarget.focus()}></NewItemNameInput>
      </NewItemOptioner>

      <NewItemOptioner>
        <NewItemOptionerLabel>新建项类型</NewItemOptionerLabel>
        <RadioGroup row defaultValue='dir' onChange={handleSelecItemType}>
          <FormControlLabel value="dir" control={<Radio />} label="目录" />
          <FormControlLabel value="word" control={<Radio />} label="单词" />
          <FormControlLabel value="sentence" control={<Radio />} label="句子" />
          <FormControlLabel value="article" control={<Radio />} label="文章" />
        </RadioGroup>
      </NewItemOptioner>

      <NewItemOptioner>
        <NewItemOptionerLabel>新建项层级</NewItemOptionerLabel>
        <RadioGroup row defaultValue='sub' onChange={handleSelecItemLevel}>
          <FormControlLabel disabled={handleDisable('levelBro', targetItemType)} value="bro" control={<Radio />} label="当前项同级" />
          <FormControlLabel value="sub" control={<Radio />} label="当前项子项" />
        </RadioGroup>
      </NewItemOptioner>

      <NewItemConfirmContainer>
        <Button onClick={handleConfirmNewItem} disabled={!checkNameContext.result} endIcon={<CheckingIcon checking={checkNameContext.checking} result={checkNameContext.result} />}> 新建 </Button>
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