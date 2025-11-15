
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react';
import { itemsMap } from '../dataSpace';
import { Button } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

interface I_BreadcrumbsProps {
  itemId: string|undefined,
}
export default function DataBreadcrumbs({itemId}:I_BreadcrumbsProps) {
  if(!itemId){
    return <></>
  }
  let currentItem = itemsMap.get(itemId)
  if(!currentItem){
    return <></>
  }
  const breadcrumbsMenuContexts:(I_MenuContext&{currentLevel:I_MenuContext['currentNextLevel']})[] =[{
    currentLevel: currentItem.parent,
    currentNextLevel: currentItem,
    subTreeItems: currentItem.parent?.children,
    anchorEl:null,
  }]
  while (currentItem.parent && currentItem.parent.type != 'user') {
    currentItem = currentItem.parent
    breadcrumbsMenuContexts.unshift({
      currentLevel: currentItem.parent,
      currentNextLevel: currentItem,
      subTreeItems: currentItem.parent?.children,
      anchorEl: null,
    })
  }

  const breadcrumbsMenuRef = useRef<I_BreadcrumbsMenuForwardRef|null>(null)




  return (
    <>
    <BreadcrumbsMenu ref={breadcrumbsMenuRef}></BreadcrumbsMenu>

      <Breadcrumbs aria-label="breadcrumbs">
      {
          breadcrumbsMenuContexts.map((value) => {
            return (
              <Button color="primary" size="small" onClick={e=>breadcrumbsMenuRef.current?.setMenuContext({...value,anchorEl:e.currentTarget})}>
                {value.currentLevel?.label}
              </Button>
            )
          })
      }
      <Button sx={{width:'fit-content'}}>{breadcrumbsMenuContexts.splice(-1)[0].currentNextLevel?.label}</Button>
      </Breadcrumbs>
    </>
  );
}

interface I_BreadcrumbsMenuProps {
  ref: React.Ref<I_BreadcrumbsMenuForwardRef>,
}
interface I_BreadcrumbsMenuForwardRef {
  setMenuContext:(newContext:I_MenuContext)=>void,
}
interface I_MenuContext {
  subTreeItems: (T_TreeItem|T_TopTreeItem)[]|undefined,
  currentLevel:T_TreeItem|T_TopTreeItem|undefined,
  currentNextLevel: T_TreeItem|T_TopTreeItem|undefined,
  anchorEl: HTMLButtonElement|null,
}
const BreadcrumbsMenu = ({ref}:I_BreadcrumbsMenuProps)=> {
  useImperativeHandle(ref,()=>{
    return {
    setMenuContext:(newContext:I_MenuContext)=> setMenuContext(newContext)
  }})
  const disabledMenuItem: T_TopTreeItem['type'][] = ['dir', 'error', 'favorite', 'recently', 'user']
  const [menuContext, setMenuContext] = useState<I_MenuContext>({
    subTreeItems: [],
    currentLevel: undefined,
    currentNextLevel: undefined,
    anchorEl: null,
  });
  const open = Boolean(menuContext.anchorEl);
  const handleClose = () => {
    setMenuContext({
      subTreeItems: [],
      currentLevel: undefined,
      currentNextLevel: undefined,
      anchorEl: null,
    });
  };
  return (
    <Menu
      anchorEl={menuContext.anchorEl}
      open={open}
      onClose={handleClose}
      aria-labelledby="breadcrumbs-items"
    >
      {
        menuContext.subTreeItems&&menuContext.subTreeItems.map((value, index, array) => {
          return (
            <MenuItem onClick={handleClose} key={value.id}>
              <Button
                endIcon={value.id == menuContext.currentNextLevel?.id ? <CheckIcon /> : <></>}
                disabled={disabledMenuItem.includes(value.type)}
              >
                {value.label}
              </Button>
            </MenuItem>
          )
        })
      }
    </Menu>
  )
}
