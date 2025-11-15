import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import type { TransitionProps } from '@mui/material/transitions';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import { useTreeItem } from '@mui/x-tree-view/useTreeItem';
import type { UseTreeItemParameters, UseTreeItemStatus } from '@mui/x-tree-view/useTreeItem';
import {
  TreeItemCheckbox,
  TreeItemIconContainer,
  TreeItemLabel,
} from '@mui/x-tree-view/TreeItem';
import { TreeItemIcon } from '@mui/x-tree-view/TreeItemIcon';
import { TreeItemProvider } from '@mui/x-tree-view/TreeItemProvider';
import { TreeItemDragAndDropOverlay } from '@mui/x-tree-view/TreeItemDragAndDropOverlay';
import { useTreeItemModel } from '@mui/x-tree-view/hooks';
import SpellcheckIcon from '@mui/icons-material/Spellcheck';
import AbcIcon from '@mui/icons-material/Abc';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import SdCardAlertOutlinedIcon from '@mui/icons-material/SdCardAlertOutlined';
import FolderIcon from '@mui/icons-material/Folder';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import PersonIcon from '@mui/icons-material/Person';
import GradeIcon from '@mui/icons-material/Grade';
import ScheduleIcon from '@mui/icons-material/Schedule';
import type { TreeViewBaseItem } from '@mui/x-tree-view';
import { callTreeViewMenu } from '@tools/page/customEvent';

type ExtendedTreeItemProps = {
  type: T_TreeItem['type'];
  id: string;
  label: string;
};

declare module 'react' {
  interface CSSProperties {
    '--tree-view-color'?: string;
    '--tree-view-bg-color'?: string;
  }
}

const TreeItemRoot = styled('li')(({ theme }) => ({
  listStyle: 'none',
  // boxSizing:'border-box',
  margin: 0,
  padding: 0,
  outline: 0,
  color: theme.palette.grey[400],
  ...theme.applyStyles('light', {
    color: theme.palette.grey[800],
  }),
}));

const TreeItemContent = styled('div')(({ theme }) => ({
  padding: theme.spacing(0.5),
  paddingRight: theme.spacing(1),
  paddingLeft: `calc(${theme.spacing(1)} + var(--TreeView-itemChildrenIndentation) * var(--TreeView-itemDepth))`,
  width: '100%',
  boxSizing: 'border-box', // prevent width + padding to overflow
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  cursor: 'pointer',
  WebkitTapHighlightColor: 'transparent',
  flexDirection: 'row-reverse',
  borderRadius: theme.spacing(0.7),
  marginBottom: theme.spacing(0.5),
  // marginTop: theme.spacing(0.5),
  fontWeight: 500,
  '&[data-expanded]:not([data-focused], [data-selected]) .labelIcon': {
    color: theme.palette.primary.dark,
    ...theme.applyStyles('light', {
      color: theme.palette.primary.main,
    }),
    '&::before': {
      content: '""',
      display: 'block',
      position: 'absolute',
      left: '16px',
      top: '44px',
      height: 'calc(100% - 48px)',
      width: '1.5px',
      backgroundColor: theme.palette.grey[700],
      ...theme.applyStyles('light', {
        backgroundColor: theme.palette.grey[300],
      }),
    },
  },
  [`&[data-focused], &[data-selected]`]: {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.primary.contrastText,
    ...theme.applyStyles('light', {
      backgroundColor: theme.palette.primary.main,
    }),
  },
  '&:not([data-focused], [data-selected]):hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    color: 'white',
    ...theme.applyStyles('light', {
      color: theme.palette.primary.main,
    }),
  },
}));

const CustomTransitionComponent = styled(Collapse)(({theme})=>({
  marginLeft: '0.5em',
  paddingLeft: '0.5em',
  borderLeft: `2px dashed ${theme.palette.grey[400]}`
}))



const TreeItemLabelText = styled(Typography)({
  color: 'inherit',
  fontFamily: 'General Sans',
  fontWeight: 500,
});

interface CustomLabelProps {
  status: UseTreeItemStatus;
  children: React.ReactNode;
  icon?: React.ElementType;
  expandable?: boolean;
}

function CustomLabel({
  status,
  icon: Icon,
  expandable,
  children,
  ...other
}: CustomLabelProps) {
  return (
    <TreeItemLabel
      {...other}
      sx={{
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {!Icon&&status.expandable&&status.expanded&&<FolderOpenIcon sx={{ mr: 1, fontSize: '1.2rem' }}/>}
      {!Icon&&status.expandable&&!status.expanded&&<FolderIcon sx={{ mr: 1, fontSize: '1.2rem' }}/>}
      {!Icon&&!status.expandable&&<FolderIcon sx={{ mr: 1, fontSize: '1.2rem' }}/>}
      {Icon && (
        <Box
          component={Icon}
          className="labelIcon"
          color="inherit"
          sx={{ mr: 1, fontSize: '1.2rem' }}
        />
      )}
      <TreeItemLabelText variant="body2" >{children}</TreeItemLabelText>
    </TreeItemLabel>
  );
}

const getIconFromFileType = (itemType: T_TopTreeItem['type']) => {
  switch (itemType) {
    case 'user':
      return PersonIcon;
    case 'favorite':
      return GradeIcon;
    case 'recently':
      return ScheduleIcon;
    case 'word':
      return SpellcheckIcon;
    case 'sentence':
      return AbcIcon;
    case 'article':
      return ArticleOutlinedIcon;
    case 'error':
      return SdCardAlertOutlinedIcon;
    default:
      return
  }
};
/**
 * CustomTreeItem是作为模板显示数据，内部事件和外部数据不好直接联通，顾采用事件处理
 * @param e 鼠标右键点击事件
 * @param itemId TreeItem的ID
 */
const noMenuType:T_TopTreeItem['type'][]=['favorite','recently']
const handleItemRightClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, itemId:string, item: TreeViewBaseItem<ExtendedTreeItemProps>)=>{
  if(noMenuType.includes(item.type))
    return
  callTreeViewMenu(e.currentTarget, item as I_DataSpaceMenuContext['item'])
  // const callTreeViewMenu = new CustomEvent('callTreeViewMenu',{
  //   detail:{
  //     anchorEl: e.currentTarget,
  //     item,
  //   }
  // })
  // window.dispatchEvent(callTreeViewMenu)
  console.log('fuck u',itemId,e, item)
}

interface CustomTreeItemProps
  extends Omit<UseTreeItemParameters, 'rootRef'>,
    Omit<React.HTMLAttributes<HTMLLIElement>, 'onFocus'> {}

const CustomTreeItem = React.forwardRef(
  function CustomTreeItem(props: CustomTreeItemProps,
                          ref: React.Ref<HTMLLIElement>,
){
  const { id, itemId, label, disabled, children, ...other } = props;

  const {
    getContextProviderProps,
    getRootProps,
    getContentProps,
    getIconContainerProps,
    getCheckboxProps,
    getLabelProps,
    getGroupTransitionProps,
    getDragAndDropOverlayProps,
    status,
  } = useTreeItem({ id, itemId, children, label, disabled, rootRef: ref });

  const item = useTreeItemModel<ExtendedTreeItemProps>(itemId)!;

  let icon=getIconFromFileType(item.type);

  return (
    <TreeItemProvider {...getContextProviderProps()}>
      <TreeItemRoot {...getRootProps(other)}>
        <TreeItemContent {...getContentProps()}
          onContextMenu={e=>handleItemRightClick(e,itemId, item)}
        >
          <TreeItemIconContainer {...getIconContainerProps()}>
            <TreeItemIcon status={status} />
          </TreeItemIconContainer>
          <TreeItemCheckbox {...getCheckboxProps()} />
          <CustomLabel
            status={status}
            {...getLabelProps({
              icon,
              expandable: status.expandable && status.expanded,
            })}
          />
          <TreeItemDragAndDropOverlay {...getDragAndDropOverlayProps()} />
        </TreeItemContent>
        {children && <CustomTransitionComponent {...getGroupTransitionProps()} />}
      </TreeItemRoot>
    </TreeItemProvider>
  );
});

export { CustomTreeItem }