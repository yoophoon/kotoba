import { Stack, styled } from "@mui/material"
import { memo, useRef, useState } from "react"
import AddIcon from '@mui/icons-material/Add';
import AddBoxIcon from '@mui/icons-material/AddBox';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * 显示和编辑单词的发音
 * //TODO 为单词添加TTS，参考anki  SAPI5/OneCoreTTS
 */
interface I_ItemDataAccentProps {
  initValue: I_CollectionWordAccent[]|undefined,
  update: (newValue: I_CollectionWordAccent[])=>void
}
export const ItemDataAccent = memo(({initValue, update}:I_ItemDataAccentProps)=>{
  const [accents, setAccents] = useState(initValue)
  const handleAccAccent = ()=>{
    const newAccent = { type: '类型', values: ['发音'] }
    console.log(accents)
    if(accents){
      setAccents([...accents, newAccent])
      update([...accents, newAccent])
    }else{
      setAccents([newAccent])
      update([newAccent])
    }
  }

  return <AccentsCantainer position={'relative'} direction={'row'} spacing={2} >
    <Stack justifyContent={'center'}><AccentType sx={{ fontWeight: 'bold' }}>音</AccentType></Stack>
    {accents?.map((accent, index, array) => {
      return <Accent key={index} type={accent.type} values={accent.values} index={index} update={update} setAccents={setAccents}>
      </Accent>
    })}
    <AccentsTools className="accentsTools">
      <AddIcon onClick={handleAccAccent}></AddIcon>
    </AccentsTools>
  </AccentsCantainer>
})

const AccentsCantainer = styled(Stack)(({theme})=>({
  '& .accentsTools':{
    display: 'none',
  },
  '&:hover .accentsTools':{
    display: 'flex',
  }
}))

const AccentsTools = styled(Stack)(({theme})=>({
  position: 'absolute',
  top: 0,
  right: theme.spacing(4),
}))



interface I_AccentProps{
  type: string,
  values: string[],
  index: number,
  setAccents: React.Dispatch<React.SetStateAction<I_CollectionWordAccent[] | undefined>>,
  update: (newValue: I_CollectionWordAccent[]) => void
}
function Accent({ type, values, index, setAccents, update}: I_AccentProps){

  const [accentContext, setAccentContext] = useState({
    editing: false,
    type,
    values,
  })
  const typeRef = useRef < HTMLInputElement | null>(null)
  const valuesRef = useRef<(HTMLInputElement)[]>([])
  const handleModifyAccent = ()=>{
    setAccentContext({...accentContext,editing:true})
  }

  const handleAddAccentValue = ()=>{
    setAccentContext({...accentContext,values:[...accentContext.values,'新发音']})
  }

  const handleModifyComplete = ()=>{
    if (typeRef.current && valuesRef.current) {
      const newType = typeRef.current.value
      const newValues = valuesRef.current.map(el => el?.value ?? '').filter(value => value && value !== '')
      setAccentContext({ type: typeRef.current.value, editing: false, values: newValues })

      setAccents(accents => {
        if (accents) {
          accents[index] = { type: newType, values: newValues }
          update([...accents])
          return [...accents]
        }
        return []
      })
    }
  }

  const handleCancelModify = ()=>{
    setAccentContext({...accentContext,editing: false})
  }

  const handleDeleteAccent = ()=>{
    setAccents(accents=>{
      if(accents){
        accents.splice(index, 1)
        update([...accents])
        return [...accents]
      }
      return []
    })
  }

  return <>
    <AccentContainer direction={'row'} spacing={1} justifyContent={'start'} alignItems={'center'}>
      {
        accentContext.editing
          ? <Stack sx={(theme) => ({ border: `2px solid ${theme.palette.warning.light}` })}>
            <AccentTypeEdit defaultValue={accentContext.type} ref={typeRef}></AccentTypeEdit>
            {
              accentContext.values.map((value, index) => {
                return <AccentValueEdit key={index} defaultValue={value} ref={el => { if (el) valuesRef.current[index] = el }}></AccentValueEdit>
              })
            }
          </Stack>
          : <><AccentType>{accentContext.type}</AccentType>
            {
              accentContext.values.map((value, index) => {
                return <AccentValue key={index}>{value}</AccentValue>
              })
            }
          </>
      }
      <AccentTool direction={'row'} className="accenttool">
        {accentContext.editing ?
          <>
            <AddBoxIcon onClick={handleAddAccentValue} />
            <CheckCircleIcon onClick={handleModifyComplete}/>
            <CancelIcon onClick={handleCancelModify}/>
          </> : <>
            <ChangeCircleIcon onClick={handleModifyAccent}></ChangeCircleIcon>
            <CancelIcon onClick={handleDeleteAccent}></CancelIcon>
          </>}
      </AccentTool>
    </AccentContainer>
  </>
}

const AccentContainer = styled(Stack)(({theme})=>({
  '& .accenttool':{
    display: 'none',
  },
  '&:hover .accenttool':{
    display: 'flex',
  }
}))

const AccentTool = styled(Stack)(({theme})=>({

}))

const AccentType = styled('label')(({ theme }) => ({
  color: theme.palette.text.primary,
  backgroundColor:theme.palette.background.paper,
  border: `2px solid ${theme.palette.info.dark}`,
  outline: 'none',
  fontSize: theme.typography.subtitle1.fontSize,
  width: 'fit-content',
  userSelect: 'none',
  paddingLeft: theme.spacing(0.5), 
  paddingRight: theme.spacing(0.5),
}))

const AccentValue = styled('label')(({ theme }) => ({
  paddingLeft: theme.spacing(0.5),
  paddingRight: theme.spacing(0.5),
  borderBottom: `2px solid ${theme.palette.info.light}`,
  outline: 'none',
  fontSize: theme.typography.body1.fontSize,
  width: 'fit-content',
  userSelect: 'none',
}))

const AccentTypeEdit = styled('input')(({ theme }) => ({
  margin: theme.spacing(0.5),
  paddingLeft: theme.spacing(0.5),
  border: 'none',
  borderLeft: `3px solid ${theme.palette.error.light}`,
  outline: 'none',
  fontSize: theme.typography.body1.fontSize,
  userSelect: 'none',
}))

const AccentValueEdit = styled('input')(({ theme }) => ({
  margin: theme.spacing(0.5),
  paddingLeft: theme.spacing(0.5),
  border: 'none',
  borderLeft: `3px solid ${theme.palette.error.light}`,
  outline: 'none',
  fontSize: theme.typography.body1.fontSize,
  userSelect: 'none',
}))