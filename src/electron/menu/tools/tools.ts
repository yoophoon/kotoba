import { Menu, MenuItem } from "electron";
import { MenuPreference } from "./tools.preferences";

export const MenuTools = new Menu()

MenuTools.append( MenuPreference )
