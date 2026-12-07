import { memo } from "react";
import type { NavbarProps } from "@/types";

import Burger from "./Burger/Burger";
import NavLogo from "./Logo/NavLogo";
import NavigationList from "../NavigationList";

import {
  NavContainer,
  NavLinks,
  NavList,
  NavListItem,
} from "./Navbar.styles";

function Navbar({
  toggleSideMenu,
  sideMenuOpen,
  navLinksData,
  activeLink,
}: NavbarProps) {
  return (
    <NavContainer>
      <NavLogo />

      <NavLinks>
        <NavigationList
          links={navLinksData}
          List={NavList}
          ListItem={NavListItem}
          activeLink={activeLink}
        />
      </NavLinks>

      <Burger
        toggle={toggleSideMenu}
        sideMenuOpen={sideMenuOpen}
      />
    </NavContainer>
  );
}

export default memo(Navbar);
