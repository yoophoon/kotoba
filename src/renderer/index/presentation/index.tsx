import Box from '@mui/material/Box';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import { Stack } from '@mui/material';
import FileExplorer from '../fileExplorer';
import DefaultPresentation from './defaultPresentation';
import DataBreadcrumbs from './breadcums';
import { useEffect, useState } from 'react';
import { itemsMap } from '../dataSpace';
import Word from './word';

export default function Presentation() {
  const handleTreeViewMenu = async (e: WindowEventMap['callDataPresentation']) => {
    const currentItem = itemsMap.get(e.detail.itemId)
    // 确认该TreeItem是否挂载itemData，如果没有则读取itemData
    let indexItem = currentItem
    if (currentItem && indexItem && !currentItem.itemData) {
      // 这个页面所有treeItem的path最后一项都是id
      const currentItemPath = [indexItem.id]
      while (indexItem && indexItem.parent && indexItem.type !== 'user') {
        console.log(currentItemPath)
        currentItemPath.unshift(indexItem.parent.label)
        indexItem = indexItem?.parent
      }
      console.log(currentItem,currentItemPath)
      currentItem.itemData = await window.kotoba.getItemData(currentItemPath)
    }
    setCurrentItem(currentItem)
  }

  /** 初始化 */
  useEffect(() => {
    window.addEventListener('callDataPresentation', handleTreeViewMenu)
    return () => {
      window.removeEventListener('callDataPresentation', handleTreeViewMenu)
    }
  }, [])

  const [currentItem, setCurrentItem] = useState<T_TreeItem|T_TopTreeItem|undefined>()
  return (<>
  
    {
      currentItem == undefined
        ? <DefaultPresentation></DefaultPresentation>
        : <Stack>
          <DataBreadcrumbs itemId={currentItem.id} />
          <Stack direction={'row'} justifyContent={'right'} flex={1} spacing={1}>
            <Box flex={1}>
              <Word itemId={currentItem.id} />
            </Box>
            {/* {Content} */}
            {/* <DataContent></DataContent> */}
            {/* {Note} */}
            {/* <DataNote></DataNote> */}
            {/* <FileExplorer /> */}
          </Stack>
        </Stack>
    }
  </>
      
  );
}
