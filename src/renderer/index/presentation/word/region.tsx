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
interface I_ItemDataLanguageProps {
  initValue: string|undefined,
  update: (newCategories: string)=>void
}
export const ItemDataLanguage = memo(({ initValue, update }: I_ItemDataLanguageProps)=>{
  const [language, setLanguage] = useState(initValue)
  const [editing, setEditing] = useState(false)
  const languageElRef = useRef<HTMLInputElement[]>([])

  const handleModifyCategories = ()=>{
    setEditing(true)
  }

  const completeModifyCategories = ()=>{
    const newLanguage = languageElRef.current.map(el=>el.value)
    setLanguage(newLanguage[0])
    setEditing(false)
    update(newLanguage[0])
  }

  const CancelModifyCategories = ()=>{
    setEditing(false)
  }

  return <Container position={'relative'} direction={'row'} spacing={2} >
    <Stack justifyContent={'center'}><DisplayItemTitle sx={{ fontWeight: 'bold' }}>语</DisplayItemTitle></Stack>
    {editing
      ? <EditItemContent ref={el => { if (el) languageElRef.current[0] = el }} defaultValue={language }></EditItemContent>
      : <DisplayItemContent >{language}</DisplayItemContent>
    }
    <ToolsContainer direction={'row'} className="categoriesTools">
      {editing
        ? <>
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