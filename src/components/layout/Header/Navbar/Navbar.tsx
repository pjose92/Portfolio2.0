
import { memo } from "react";
import Link from "next/link";

import type { NavbarProps } from "@/types";

import Burger from "./Burger/Burger";
import NavLogo from "./Logo/NavLogo";
import HoCNavLink from "@/components/layout/Header/HoCNavLink";

import {
  NavContainer,
  NavLinks,
  NavList,
  NavListItem,
} from "./Navbar.styles";

type DesktopNavProps = Pick<
  NavbarProps,
  "navLinksData" | "activeLink"
>;

function HoCNavLinkDesktop({
  navLinksData,
  activeLink,
}: DesktopNavProps) {
  return HoCNavLink(
    NavList,
    NavListItem,
    Link,
    navLinksData,
    "DefaultNav",
    null,
    activeLink
  );
}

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
        <HoCNavLinkDesktop
          navLinksData={navLinksData}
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
