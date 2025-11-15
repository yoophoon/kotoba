import { Menu, MenuItem, shell } from "electron"
import { MenuFile } from "./file/file"
import { MenuTools } from "./tools/tools"
import { MenuAbout } from "./about/about"


const applicationMenu = new Menu()
applicationMenu.append(new MenuItem({label: '文件', submenu: MenuFile}))
applicationMenu.append(new MenuItem({ label: '工具', submenu: MenuTools }))
applicationMenu.append(new MenuItem({ label: '关于', submenu: MenuAbout }))

Menu.setApplicationMenu(applicationMenu)

const menu = Menu.buildFromTemplate([
  {
    label: "文件",
    submenu: [
      {
        label: '切换用户',
        /** 好像只在macos有效 */
        toolTip: '创建、切换用户数据集',
      },
      { type: 'separator' },
      {
        label: '导入'
      },
      {
        label: '导出'
      },
      { type: 'separator' },
      {
        label: '退出',
      }
    ]
  },
  {
    label: 'Menu',
    submenu: [
      { label: 'Hello' },
      { type: 'separator' },
      { label: 'Electron', type: 'checkbox', checked: true }
    ]
  },
  {
    label: '帮助',
    submenu: [
      { label: '@Github',
        // TODO: 设置菜单栏图标的大小
        // icon: path.join(configData.dir.appRoot,configData.dir.asset,'github.png')

        // 打开项目地址
        // click: () => { shell.openExternal(import.meta.env.VITE_PROJECT_ADDRESS) },
      },
      { label: '' },
      { label: '' },
      { label: 'about' },
    ]
  }
])




