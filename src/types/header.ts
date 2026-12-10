
import type { Dispatch, SetStateAction } from "react";
import type { NavigationLink, SectionId } from "./navigation";

export interface HeaderProps {
  activeLink: SectionId;
}

export interface NavbarProps extends HeaderProps {
  toggleSideMenu: () => void;
  sideMenuOpen: boolean;
  navLinksData: NavigationLink[];
}

export interface BurgerProps {
  toggle: () => void;
  sideMenuOpen: boolean;
}

export interface SideMenuProps extends HeaderProps {
  sideMenuOpen: boolean;
  setShowSide: Dispatch<SetStateAction<boolean>>;
  navLinksData: NavigationLink[];
}

export interface SideMenuStyleProps {
  $sideMenuOpen: boolean;
}
