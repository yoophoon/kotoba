import { useCallback, useState } from "react";
import { itemsMap } from "../../dataSpace";
import { ItemDataAccent } from "./accent";
import { ItemDataTitle } from "./itemTitle";
import { ItemDataCategories } from "./categories";
import { Box, Stack } from "@mui/material";
import { ItemDataLanguage } from "./region";
import { ItemDataMeanings } from "./meaning";

/**
 * 所有子组件均在这里向 后台发送数据，页面不与子组件进行数据传递
 * 数据更新均有当前组件向子组件提供方法
 * 子组件均为 memo 组件
 */
interface I_WordProps {
  itemId: string,
}
export default function Word({ itemId }: I_WordProps) {
  const currentItem = itemsMap.get(itemId)
  if (!currentItem || currentItem.type !== 'word' || !currentItem.itemData)
    return <></>
  
  const sync2Disk = (newItemData:I_CollectionWord)=>{
    const path = [currentItem.id]
    let parent = currentItem.parent
    while(parent&&parent.type!='user'){
      path.unshift(parent.label)
      parent = parent.parent
    }
    if(parent){
      path.unshift(parent.label)
    }
    window.kotoba.updateItemData(path, newItemData)
  }
  const currentItemData = currentItem.itemData as I_CollectionWord
  const currentItemDataProxy = new Proxy(currentItemData, {
    set<K extends keyof I_CollectionWord>(target: I_CollectionWord, p: K, newValue: I_CollectionWord[K], receiver: any) {
      target[p] = newValue
      console.log(target)
      sync2Disk(target)
      return true
    }
  })

  /** 同步标题修改 */
  const updateTitle = useCallback((newTitle: string) => {
    currentItemDataProxy.word = newTitle
    sync2Disk(currentItemData)
  }, [])

  // 标题设置里面添加是否显示发音
  const [showAccent, setShowAccent] = useState(currentItemData.showAccent ?? false)

  const handleShowAccent = useCallback((toggleAccent: boolean) => {
    console.log(toggleAccent)
    setShowAccent(toggleAccent)
    currentItemDataProxy.showAccent = toggleAccent
  }, [])

  // 更新发音数据
  const updateAccent = useCallback((newAccent: I_CollectionWordAccent[]) => {
    currentItemDataProxy.accent = newAccent
  }, [])

  // 更新单词类别
  const updateCategoryes = useCallback((newCategories:I_CollectionWord['categories'])=>{
    currentItemDataProxy.categories = newCategories
  },[])

  // 更新单词所属语言
  const updateLanguage = useCallback((newLanguage:I_CollectionWord['language'])=>{
    currentItemDataProxy.language = newLanguage
  },[])

  const updateMeanings = useCallback((newMeanings: I_CollectionWordMeaning[])=>{
    
  },[])
  return <Stack direction={'column'} spacing={1} sx={{marginLeft: '2rem'}}>
    {/* <h1>{currentItem.itemData?.title == currentItem.label ? currentItem.label : currentItemData.word}</h1> */}
    <ItemDataTitle initValue={currentItem.label} updateTitle={updateTitle} showAccent={handleShowAccent} />
    <ItemDataLanguage initValue={currentItemData.language} update={updateLanguage}/>
    <ItemDataCategories initValue={currentItemData.categories} update={updateCategoryes} />
    {showAccent && <ItemDataAccent initValue={currentItemData.accent} update={updateAccent}></ItemDataAccent>}
    <ItemDataMeanings initValue={currentItemData.meanings} update={updateMeanings}/>
  </Stack>
}