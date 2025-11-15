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
interface I_ItemDataMeaningsProps {
  initValue: I_CollectionWordMeaning[],
  update: (newMeanings: I_CollectionWordMeaning[])=>void
}
export const ItemDataMeanings = memo(({ initValue, update }: I_ItemDataMeaningsProps)=>{
  const [meanings, setMeanings] = useState(initValue)

  const addTheFirstMeaning = ()=>{
    setMeanings([{
      id: crypto.randomUUID(),
      translation: '单词意义',
      egSentences: [],
    }])
  }

  return <Container position={'relative'} direction={'column'} spacing={2} >
    {(meanings&&meanings.length !== 0)
      ? meanings.map((meaning, index, array) => {
        return <WordMeaning key={meaning.id} curIndex={index} value={meaning} update={update} setMeanings={setMeanings} initEditing={meaning.translation == '单词意义'} />
      })
      : <DisplayItemContent onClick={addTheFirstMeaning}>暂无翻译及例句，点击增加内容吧</DisplayItemContent>
    }
  </Container>
})

interface I_WordMeaningProps {
  initEditing: boolean,
  curIndex: number,
  value: I_CollectionWordMeaning,
  update: (newMeanings: I_CollectionWordMeaning[]) => void,
  setMeanings: React.Dispatch<React.SetStateAction<I_CollectionWordMeaning[]>>,
}
function WordMeaning({ initEditing, curIndex, value, update, setMeanings }: I_WordMeaningProps){
  const translationElRef = useRef<HTMLInputElement[]>([])
  const egSentencesElRef = useRef<HTMLInputElement[]>([])
  
  const [meaning, setMeaning] = useState(value)
  const [editing, setEditing] = useState(initEditing)

  const modifyMeaning = ()=>{
    setEditing(true)
  }

  const deleteCurrentMeaning = ()=>{
    setMeanings(meanings=>{
      const newMeanings = meanings.toSpliced( curIndex, 1)
      update(newMeanings)
      return newMeanings
    })
  }

  const addNewMeaningAfter = ()=>{
    setMeanings(meanings => {
      const newMeanings = meanings.toSpliced(curIndex, 0,{
        id: crypto.randomUUID(),
        translation: '单词意义',
        egSentences: [],
      })
      update(newMeanings)
      return newMeanings
    })
  }

  const cancelModify = ()=>{
    setEditing(false)
  }

  const completeModify = ()=>{
    const newTranslation = translationElRef.current[0].value
    const newEgSentences:{translation:string,sentence:string}[] = []
    for(let index=0;index< egSentencesElRef.current.length;index +=2){
      if(egSentencesElRef.current[index].value!=='')
        newEgSentences.push({
          sentence: egSentencesElRef.current[index].value,
          translation: egSentencesElRef.current[index+1].value
      })
    }
    setEditing(false)
    setMeaning({id:meaning.id, translation: newTranslation, egSentences: newEgSentences})
    setMeanings(meanings=>{
      const newMeanings = meanings.toSpliced(curIndex,1,{
        id: meaning.id, 
        translation: newTranslation, 
        egSentences: newEgSentences
      })
      update(newMeanings)
      return newMeanings
    })
  }

  const addNewEgSentence = ()=>{
    console.log(meaning)
    if (meaning.egSentences){
      setMeaning({ ...meaning, egSentences: [...meaning.egSentences, { translation: '新例句', sentence: '新例句' }] })
    }else(
      setMeaning({ ...meaning, egSentences: [{ translation: '新例句', sentence: '新例句' }] })
    )
  }
  return <>
    <Container flex={1} alignItems={'start'}>
      <Stack justifyContent={'center'} direction={'row'} spacing={2}>
        <DisplayItemTitle sx={{ fontWeight: 'bold' }}>意</DisplayItemTitle>
        {editing
          ? <EditItemContent defaultValue={value.translation} ref={el=>{if(el) translationElRef.current[0]=el}}></EditItemContent>
          : <DisplayItemContent>{value.translation}</DisplayItemContent>
        }
      </Stack>
      <Container>
        {editing
          ? meaning.egSentences?.map((egSentence, egIndex, egSentences) => {
            return <>
              <EditItemContent key={egIndex} defaultValue={egSentence.sentence} ref={el=>{if(el) egSentencesElRef.current[2*egIndex]=el}}></EditItemContent>
              <EditItemContent key={egIndex} defaultValue={egSentence.translation} ref={el => { if (el) egSentencesElRef.current[2*egIndex + 1] = el }}></EditItemContent>
            </>
          })
          : meaning.egSentences?.map((egSentence, egIndex, egSentences) => {
            return <>
              <DisplayItemContent key={egIndex}>{egSentence.sentence}</DisplayItemContent>
              <DisplayItemContent key={egIndex}>{egSentence.translation}</DisplayItemContent>
            </>
          })
        }
      </Container>
      <ToolsContainer direction={'row'} className="egSentenceTools">
        {editing
          ? <>
            <AddBoxIcon onClick={addNewEgSentence} />
            <CheckCircleIcon onClick={completeModify}/>
            <CancelIcon onClick={cancelModify}/>
          </>
          : <>
            <AddIcon onClick={addNewMeaningAfter}/>
            <CloseIcon onClick={deleteCurrentMeaning} />
            <DriveFileRenameOutlineIcon onClick={modifyMeaning} />
          </>
        }
      </ToolsContainer>
    </Container>
  </>
}

const Container = styled(Stack)(({theme})=>({
  position: 'relative',
  '&:hover .egSentenceTools':{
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