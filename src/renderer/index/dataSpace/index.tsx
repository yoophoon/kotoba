export { itemsTree, itemsMap, treeUtil, configData, userLevel, appTopLevel } from './getInitData'
export { CustomTreeItem } from './treeView/TreeItemCustom'
export { MemoTreeView } from './treeView/TreeviewMemo'
export { DataSpaceMenu } from './menu'

// import {useRef, useState} from 'react';
// import Box from '@mui/material/Box';
// import type { TreeViewBaseItem } from '@mui/x-tree-view/models';
// import { RichTreeView } from '@mui/x-tree-view/RichTreeView';
// import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
// import Divider, { dividerClasses } from '@mui/material/Divider';
// import DragHandleIcon from '@mui/icons-material/DragHandle';
// import FolderIcon from '@mui/icons-material/Folder';
// import FolderOpenIcon from '@mui/icons-material/FolderOpen';
// import {itemsTree, itemsMap} from './getInitData'
// import { CustomTreeItem } from './treeView';
// import { DataSpaceMenu } from './menu';

// // 路径采用 访问父节点的名字的形式
// // 当前节点用一个属性指向父节点的引用
// const ITEMS: TreeViewBaseItem[] = [
//   {
//     id: 'grid',
//     label: 'Data Grid',
//     children: [
//       { id: 'grid-community', label: '@mui/x-data-grid' },
//       { id: 'grid-pro', label: '@mui/x-data-grid-pro' },
//       { id: 'grid-premium', label: '@mui/x-data-grid-premium' },
//     ],
//   },
//   {
//     id: 'pickers',
//     label: 'Date and Time Pickers',
//     children: [
//       { id: 'pickers-community', label: '@mui/x-date-pickers' },
//       { id: 'pickers-pro', label: '@mui/x-date-pickers-pro' },
//     ],
//   },
//   {
//     id: 'charts',
//     label: 'Charts',
//     children: [{ id: 'charts-community', label: '@mui/x-charts' }],
//   },
//   {
//     id: 'tree-view',
//     label: 'Tree View',
//     children: [{ id: 'tree-view-community', label: '@mui/x-tree-view' }],
//   },
// ];

// interface I_DataSpaceControl {
//   drag: boolean,
//   display: 'none'|'block',
//   width: number,
//   originalWidth: number,
//   dragButton:{
//     border: 'none'|'solid 2px green',
//   }
// }

// export default function DataSpace() {
//   const [dataSpaceControl, setDataSpaceControl] = useState<I_DataSpaceControl>({
//     drag: false,
//     display: 'block',
//     width: 300,
//     originalWidth: 300,
//     dragButton:{
//       border: 'none',
//     }
//   })

//   const throttleRef = useRef(Date.now())

//   const handleCollapseDataSpace = (e: React.MouseEvent<HTMLDivElement, MouseEvent>)=>{
//     if (dataSpaceControl.display == 'block') {
//       setDataSpaceControl({
//         ...dataSpaceControl,
//         display: 'none',
//         width: 0,
//         dragButton: {
//           border: 'solid 2px green',
//         }
//       })
//     } else {
//       setDataSpaceControl({
//         ...dataSpaceControl,
//         display: 'block',
//         width: dataSpaceControl.originalWidth,
//         dragButton: {
//           border: 'none',
//         }
//       })
//     }
//     itemsTree[0].label='fuck u'
//     console.log(itemsTree)
//     console.log(itemsMap)
//   }

//   const mouseDownOnResizeDataSpace = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
//     setDataSpaceControl({
//         ...dataSpaceControl,
//         drag: true,
//     })
    
//     window.addEventListener('mousemove', mouseMoveOnResizeDataSpace)
//     window.addEventListener('mouseup', mouseUpOnResizeDataSpace)
//   }

//   const mouseMoveOnResizeDataSpace = (e: MouseEvent) => {
//     if(e.clientX < 200 || dataSpaceControl.display == 'none' || Date.now() - throttleRef.current < 20)
//       return

//     setDataSpaceControl({
//       ...dataSpaceControl,
//       width: e.clientX,
//       originalWidth: e.clientX,
//     })
//   }

//   const mouseUpOnResizeDataSpace = (e: MouseEvent) => {
//     window.removeEventListener('mousemove', mouseMoveOnResizeDataSpace)
//     window.removeEventListener('mouseup', mouseUpOnResizeDataSpace)
//   }

//   const handleLabelChange = (itemId: string, newLabel: string) => {
//     // console.log(newLabel)
//     // console.log(itemsMap.get(itemId)?.label)
//     // const path = [itemsMap.get(itemId)?.label]
//     // let parent = itemsMap.get(itemId)?.parent
//     // if (parent?.children) {
//     //   parent.children.forEach(child => {
//     //     child.label == newLabel
//     //   })
//     // }
//     // while (parent) {
//     //   path.unshift(parent.label)
//     //   parent = parent.parent
//     // }

//   }

//   return (
//     <Box
//       sx={{
//         position: 'relative',
//         width: `calc(${dataSpaceControl.width}px + 0.5em)`,
//         minWidth: '1em',
//         height: '100vh',
//         display: {
//           md: 'none',
//           lg: 'block',
//         }
//       }}
//     >
//       <Box
//         sx={{
//           width: '100%',
//           height: 'calc(100vh)',
//           position: 'absolute',
//           overflow: 'auto',
//           overflowX: 'hidden',
//           scrollbarWidth: 'none',
//           pr: '1em',
//         }}
//       >
//         <RichTreeView
//           // isItemEditable
//           items={itemsTree}
//           onItemLabelChange={handleLabelChange}
//           slots={{
//             item: CustomTreeItem,
//             collapseIcon: FolderIcon,
//             expandIcon: FolderOpenIcon,
//           }}
//           // defaultExpandedItems={['grid', 'pickers']}
//           sx={{
//             userSelect:'none',
//           }}
//         />
//       </Box>
//       <Box
//         sx={{
//           height: '1em',
//           width: '1em',
//           position: 'fixed',
//           top: 'calc(50vh - 0.5em)',
//           left: dataSpaceControl.width ? `calc(${dataSpaceControl.width}px - 0.5em)` : '1px',
//           rotate: '90deg',
//           opacity: 0.3,
//           border: dataSpaceControl.dragButton.border,
//           overflow: 'hidden',
//           display: 'flex',
//           cursor: 'col-resize',
//           justifyContent: 'center',
//           alignItems: 'center',
//           '&:hover': {
//             opacity: 0.8
//           }
//         }}
//         onDoubleClick={handleCollapseDataSpace}
//         onMouseDown = {mouseDownOnResizeDataSpace}
//       >
//         <DragHandleIcon />
//       </Box>
//     </Box>
//   );
// }


