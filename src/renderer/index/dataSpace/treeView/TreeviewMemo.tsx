import { Box, styled } from "@mui/material";
import { RichTreeView, useTreeViewApiRef } from "@mui/x-tree-view";
import { memo, useEffect, useState } from "react";
import { appTopLevel, itemsMap } from "../getInitData";
import { CustomTreeItem } from "./TreeItemCustom";
import { DataSpaceMenu } from "../menu";
import { callDataPresentation } from "@tools/page/customEvent";


export const MemoTreeView = memo(() => {
  const handleTreeViewUpdate = (e:WindowEventMap['callTreeViewUpdate'])=>{
    setItemsTree([...appTopLevel.children])
    if(e.detail.updateExpansion){
      setExpansion([...appTopLevel.expansion])
      console.log('call expansion update')
    }
  }

  useEffect(()=>{
    window.addEventListener('callTreeViewUpdate', handleTreeViewUpdate)
      return ()=>{
        window.removeEventListener('callTreeViewUpdate', handleTreeViewUpdate)
      }
  },[])

  const treeViewApiRef = useTreeViewApiRef()

  const handleItemClick = (event: React.MouseEvent, itemId: string)=>{
    appTopLevel.focus = itemId
    const currentTreeItem = itemsMap.get(itemId)
    const expansionItem:T_TopTreeItem['type'][] = ['dir','favorite','recently','user']
    console.log(treeViewApiRef.current)
    if(currentTreeItem&&expansionItem.includes(currentTreeItem.type)){
      console.log('expansion item')
      if(appTopLevel.expansion.includes(itemId)){
        console.log('collapse')
        treeViewApiRef.current?.setItemExpansion({ itemId, event, shouldBeExpanded: false })
        appTopLevel.expansion.filter((expansionedItem, index, array)=>{
          if(expansionedItem == itemId)
            array.splice(index,1)
        })
      }else{
        console.log('expansioned')
        treeViewApiRef.current?.setItemExpansion({ itemId, event, shouldBeExpanded: false })
        appTopLevel.expansion.push(itemId)
      }
    }else{
      appTopLevel.focus = itemId
      callDataPresentation(itemId)
    }
    setExpansion([...appTopLevel.expansion])
  }

  const [itemsTree, setItemsTree] = useState(appTopLevel.children)
  const [expansion, setExpansion] = useState(appTopLevel.expansion)

  return (
    <TreeViewContainer>
      <RichTreeView
        selectedItems={appTopLevel.focus}
        expandedItems={expansion}
        apiRef={treeViewApiRef}
        // isItemEditable
        // disableSelection
        items={itemsTree}
        // onItemLabelChange={handleLabelChange}
        slots={{
          item: CustomTreeItem,
        }}
        expansionTrigger='content'
        itemChildrenIndentation={0}
        // onItemExpansionToggle={onItemExpansionToggle}
        onItemClick={handleItemClick}
        // defaultExpandedItems={['grid', 'pickers']}
        // defaultSelection
        // https://mui.com/x/react-tree-view/rich-tree-view/focus/
        // apiRef.current?.focusItem(event, 'pickers');
        sx={{
          userSelect: 'none',
        }}
      />
      <DataSpaceMenu/>
    </TreeViewContainer>)
})

/** styled TreeView容器 */
const TreeViewContainer = styled(Box)(({theme})=>({
  width: '100%',
  height: 'calc(100vh)',
  position: 'absolute',
  overflow: 'auto',
  overflowX: 'hidden',
  scrollbarWidth: 'none',
  paddingRight: '1em',
}))


const onItemExpansionToggle = (event: React.SyntheticEvent | null, itemId: string, isExpanded: boolean) =>{
  if(isExpanded&&!appTopLevel.expansion.includes(itemId)){
    appTopLevel.expansion.push(itemId)
  }else if(!isExpanded&&appTopLevel.expansion.includes(itemId)){
    appTopLevel.expansion.filter((expansionItem, index, array)=>{
      if(expansionItem==itemId)
        array.splice(index,1)
    })
  }
}