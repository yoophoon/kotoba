import { Stack, styled } from "@mui/material"
import { memo, useRef, useState } from "react"
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import AddIcon from '@mui/icons-material/Add';
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from '@mui/icons-material/Close';

import AddBoxIcon from '@mui/icons-material/AddBox';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * 显示和编辑单词的发音
 * //TODO 为单词添加TTS，参考anki  SAPI5/OneCoreTTS
 */
interface I_ItemDataCategoriesProps {
  initValue: string[]|undefined,
  update: (newCategories: string[])=>void
}
export const ItemDataCategories = memo(({ initValue, update }: I_ItemDataCategoriesProps)=>{
  const [categories, setCategories] = useState(initValue)
  const [editing, setEditing] = useState(false)
  const categoriesElRef = useRef<HTMLInputElement[]>([])

  const handleAddCategory = ()=>{
    const newCategory = '新类别'
    if(categories){
      setCategories([...categories, newCategory])
    }else{
      setCategories([newCategory])
    }
  }

  const handleModifyCategories = ()=>{
    setEditing(true)
  }

  const completeModifyCategories = ()=>{
    const newCategories = categoriesElRef.current.map(el=>el.value).filter(value=>value!=='')
    setCategories(newCategories)
    setEditing(false)
    update(newCategories)
  }

  const CancelModifyCategories = ()=>{
    setEditing(false)
  }

  return <Container position={'relative'} direction={'row'} spacing={2} >
    <Stack justifyContent={'center'}><DisplayItemTitle sx={{ fontWeight: 'bold' }}>类</DisplayItemTitle></Stack>
    {editing
      ? categories?.map((category, index, array) => {
        return <EditItemContent key={index} ref={el => { if (el) categoriesElRef.current[index] = el }} defaultValue={ category }></EditItemContent>
      })
      : categories?.map((category, index, array) => {
        return <DisplayItemContent key={index} >{category}</DisplayItemContent>
      })
    }
    <ToolsContainer direction={'row'} className="categoriesTools">
      {editing
        ? <>
          <AddIcon onClick={handleAddCategory}></AddIcon>
          <DoneIcon onClick={completeModifyCategories}/>
          <CloseIcon onClick={CancelModifyCategories}/>
        </>
        : <>
          <DriveFileRenameOutlineIcon onClick={handleModifyCategories} />

        </>
      }
    </ToolsContainer>
  </Container>
})

const Container = styled(Stack)(({theme})=>({
  position: 'relative',
  '&:hover .categoriesTools':{
    display: 'flex',
  }
}))

const DisplayItemTitle = styled('label')(({theme})=>({
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.paper,
  border: `2px solid ${theme.palette.info.dark}`,
  fontSize: theme.typography.subtitle1.fontSize,
  width: 'fit-content',
  userSelect: 'none',
  paddingLeft: theme.spacing(0.5),
  paddingRight: theme.spacing(0.5),
}))

const DisplayItemContent = styled('label')(({theme})=>({
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.paper,
  borderBottom: `2px solid ${theme.palette.info.light}`,
  fontSize: theme.typography.subtitle1.fontSize,
  width: 'fit-content',
  userSelect: 'none',
  paddingLeft: theme.spacing(0.5),
  paddingRight: theme.spacing(0.5),
}))

const EditItemContent = styled('input')(({theme})=>({
  width: '6rem',
  outline: 'none',
  border: 'none',
  borderLeft: `2px solid ${theme.palette.error.light}`,
  paddingLeft: theme.spacing(1)
}))

const ToolsContainer = styled(Stack)(({theme})=>({
  display: 'none',
  position: 'absolute',
  top: 0,
  right: theme.spacing(4),
}))