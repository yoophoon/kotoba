import { Menu, MenuItem } from "electron";
import { MenuSwitchUser } from "./file.switchUser";

export const MenuFile = new Menu()

MenuFile.append(new MenuItem({
  label:'用户',
  submenu: MenuSwitchUser,
}))

