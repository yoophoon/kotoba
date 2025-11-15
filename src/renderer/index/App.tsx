import { createContext, useContext, useRef, useState } from 'react'
import { Box, Stack, styled } from '@mui/material'
import Presentation from './presentation'
import DragHandleIcon from '@mui/icons-material/DragHandle';
import { MemoTreeView } from './dataSpace'

interface I_DataSpaceControl {
  drag: boolean,
  display: 'none'|'block',
  width: number,
  originalWidth: number,
  dragButton:{
    border: 'none'|'solid 2px green',
  }
}

const TreeViewContextContainer = createContext<I_TreeViewContext|null>(null)
export const getTreeViewContext = ()=>useContext(TreeViewContextContainer)

function App() {
  
  /** 左侧目录控制结构 */
  const [dataSpaceControl, setDataSpaceControl] = useState<I_DataSpaceControl>({
    drag: false,
    display: 'block',
    width: 300,
    originalWidth: 300,
    dragButton:{
      border: 'none',
    }
  })


  /** 折叠或展开目录 */
  const handleCollapseDataSpace = (e: React.MouseEvent<HTMLDivElement, MouseEvent>)=>{
    if (dataSpaceControl.display == 'block') {
      setDataSpaceControl({
        ...dataSpaceControl,
        display: 'none',
        width: 0,
        dragButton: {
          border: 'solid 2px green',
        }
      })
    } else {
      setDataSpaceControl({
        ...dataSpaceControl,
        display: 'block',
        width: dataSpaceControl.originalWidth,
        dragButton: {
          border: 'none',
        }
      })
    }
  }

  /** 按下鼠标添加鼠标移动监听 */
  const mouseDownOnResizeDataSpace = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    setDataSpaceControl({
        ...dataSpaceControl,
        drag: true,
    })
    
    window.addEventListener('mousemove', mouseMoveOnResizeDataSpace)
    window.addEventListener('mouseup', mouseUpOnResizeDataSpace)
  }

  /** 设置目录大小节流 */
  const throttleRef = useRef(Date.now())
  /** 按下鼠标左键拖拽设置目录大小 */
  const mouseMoveOnResizeDataSpace = (e: MouseEvent) => {
    if(dataSpaceControl.display == 'none' || Date.now() - throttleRef.current < 20)
      return

    setDataSpaceControl({
      ...dataSpaceControl,
      width: e.clientX<200?200:e.clientX,
      originalWidth: e.clientX,
    })
  }

  /** 松开鼠标移出事件监听 */
  const mouseUpOnResizeDataSpace = (e: MouseEvent) => {
    window.removeEventListener('mousemove', mouseMoveOnResizeDataSpace)
    window.removeEventListener('mouseup', mouseUpOnResizeDataSpace)
  }

  return (
    <Box>
      <Stack direction="row" spacing={1} >
        {/* {TreeView} */}
        <LeftPanel
          sx={{
            width: `calc(${dataSpaceControl.width}px + 0.5em)`,
            minWidth: `calc(${dataSpaceControl.width}px + 0.5em)`,
          }}
        >
          <MemoTreeView></MemoTreeView>
          <ResizeButton
            sx={{
              left: dataSpaceControl.width ? `calc(${dataSpaceControl.width}px - 0.5em)` : '1px',
              border: dataSpaceControl.dragButton.border,
            }}
            onDoubleClick={handleCollapseDataSpace}
            onMouseDown={mouseDownOnResizeDataSpace}
          >
            <DragHandleIcon />
          </ResizeButton>
        </LeftPanel>
        <Presentation/>
      </Stack>
    </Box>
  )
}

/** styled 调整左侧目录大小样式按钮 */
const ResizeButton = styled(Box)(({theme})=>({
  height: '1em',
  width: '1em',
  position: 'fixed',
  top: 'calc(50vh - 0.5em)',
  rotate: '90deg',
  opacity: 0.3,
  overflow: 'hidden',
  display: 'flex',
  cursor: 'col-resize',
  justifyContent: 'center',
  alignItems: 'center',
  '&:hover': {
    opacity: 0.8
  }
}))

/** styled 目录页面内布局容器 */
const LeftPanel = styled(Box)(({theme})=>({
  position: 'relative',

  height: '100vh',
  [theme.breakpoints.down('lg')]: {
    display: 'none',
  },
}))

export default App
