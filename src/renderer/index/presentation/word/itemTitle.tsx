import { Stack, styled, } from "@mui/material"
import { memo, useRef, useState } from "react"
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from '@mui/icons-material/Close';
import FontDownloadOffIcon from '@mui/icons-material/FontDownloadOff';
import FontDownloadIcon from '@mui/icons-material/FontDownload';

interface I_ItemDataTitleProps {
  /** itemData['word']|itemData['sentence']|itemData['article'], 默认值为itemData['title'] */
  initValue: string|undefined,
  /** 更新上面属性的方法，由父组件提供 */
  updateTitle:(newValue:string)=>void,
  /** 控制itemData是否显示发音，由父组件提供 */
  showAccent?: (showAccent: boolean) => void,
}

function itemDataTitle({ initValue, updateTitle, showAccent }: I_ItemDataTitleProps) {
  /** 组件自保留状态 */
  const [itemTitleContext, setItemTitleContext] = useState({
    editing: !Boolean(initValue),
    value: initValue ?? '',
  })

  /** title元素引用 */
  const itemDataTitleRef = useRef<HTMLInputElement>(null)

  /** 修改标题按钮事件 */
  const handleModifyItemTitle = () => {
    if (!itemDataTitleRef.current) return
    itemDataTitleRef.current.disabled = false
    itemDataTitleRef.current?.focus()
    setItemTitleContext({ ...itemTitleContext, editing: true })
  }

  /** 标题修改完成按钮事件 */
  const handleAcceptItemTitle = () => {
    if (!itemDataTitleRef.current) return
    if (itemDataTitleRef.current.value !== itemTitleContext.value) {
      updateTitle(itemDataTitleRef.current.value)
    }
    setItemTitleContext({ editing: false, value: itemDataTitleRef.current.value })
  }

  /** 取消修改标题按钮事件 */
  const handleCancelItemTitle = () => {
    if (!itemDataTitleRef.current) return
    itemDataTitleRef.current.value = itemTitleContext.value ?? ''
    itemDataTitleRef.current.disabled = true
    setItemTitleContext({ ...itemTitleContext, editing: false })
  }

  /** 是否显示发音项，一般仅为word生效 */
  const [toggleAccent, setToggleAccent] = useState(false)
  const handleToggleAccent = (toggleAccent: boolean) => {
    showAccent && showAccent(toggleAccent)
    setToggleAccent(toggleAccent)
  }
  return <>
    <TitleContainer direction={'column'} position={'relative'}>
      <Title disabled={!itemTitleContext.editing} placeholder="输入标题" defaultValue={initValue} autoFocus ref={itemDataTitleRef}></Title>
      <Stack direction={'row'} id='title_modifier' sx={{ alignContent: 'center', position: 'absolute', top: 0, right: '2rem', }} spacing={1} >
        {
          itemTitleContext.editing ? <>
            <DoneIcon onClick={handleAcceptItemTitle} />
            <CloseIcon onClick={handleCancelItemTitle} />
          </>
            : <DriveFileRenameOutlineIcon onClick={handleModifyItemTitle} />
        }
        {showAccent && toggleAccent
          ? <FontDownloadIcon onClick={() => handleToggleAccent(false)} />
          : <FontDownloadOffIcon onClick={() => handleToggleAccent(true)} />
        }
      </Stack>
    </TitleContainer>
  </>
}

export const ItemDataTitle = memo(itemDataTitle)

const TitleContainer = styled(Stack)(({theme})=>({
  '& #title_modifier':{
    display: 'none',
  },
  '&:hover #title_modifier':{
    display: 'flex',
  }
}))

const Title = styled('input')(({theme})=>({
  border: 'none',
  outline: 'none',
  fontSize: theme.typography.h2.fontSize,
  width: 'fit-content',
  userSelect: 'none',
  '&:disabled':{
    background: 'none',
    color: theme.palette.text.primary
  }
}))