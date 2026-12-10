
import { memo } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import type { NavbarProps } from "@/types";

import Burger from "./Burger/Burger";
import NavLogo from "./Logo/NavLogo";
import NavigationList from "../NavigationList";

import {
  NavContainer,
  NavLinks,
  NavList,
  NavListItem,
  NavContactButton,
} from "./Navbar.styles";

function Navbar({
  toggleSideMenu,
  sideMenuOpen,
  navLinksData,
  activeLink,
}: NavbarProps) {
  // Contact has a dedicated CTA in the desktop navigation.
  const desktopLinks = navLinksData.filter(
    ({ element }) => element !== "contact"
  );

  return (
    <NavContainer aria-label="Primary navigation">
      <NavLogo />

      <NavLinks>
        <NavigationList
          links={desktopLinks}
          List={NavList}
          ListItem={NavListItem}
          activeLink={activeLink}
        />

        <NavContactButton
          href="/#contact"
          aria-current={
            activeLink === "contact" ? "location" : undefined
          }
        >
          Let&apos;s talk
          <FiArrowUpRight aria-hidden="true" />
        </NavContactButton>
      </NavLinks>

      <Burger
        toggle={toggleSideMenu}
        sideMenuOpen={sideMenuOpen}
      />
    </NavContainer>
  );
}

export default memo(Navbar);
