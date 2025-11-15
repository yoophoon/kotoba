import { Menu, MenuItem } from "electron";
import { MenuAtGithub } from "./about.github";

export const MenuAbout = new Menu()

MenuAbout.append( MenuAtGithub )
