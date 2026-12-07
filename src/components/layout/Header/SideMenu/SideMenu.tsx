
import { memo } from "react";
import Link from "next/link";

import type { SideMenuProps } from "@/types";

import SocialMedia from "./NavSocialMedia/NavSocialMedia";
import HoCNavLink from "@/components/layout/Header/HoCNavLink";

import {
  NavSideMenu,
  Aside,
  AsideNavContainer,
  AsideNavList,
  AsideNavListItem,
} from "./SideMenu.styles";

type MobileNavProps = Pick<
  SideMenuProps,
  "navLinksData" | "setShowSide"
>;

function HoCNavLinkSmallDevice({
  navLinksData,
  setShowSide,
}: MobileNavProps) {
  return HoCNavLink(
    AsideNavList,
    AsideNavListItem,
    Link,
    navLinksData,
    "AsideNav",
    setShowSide
  );
}

function SideMenu({
  sideMenuOpen,
  setShowSide,
  navLinksData,
}: SideMenuProps) {
  return (
    <NavSideMenu
      id="mobile-navigation"
      $sideMenuOpen={sideMenuOpen}
      aria-hidden={!sideMenuOpen}
    >
      <Aside>
        <AsideNavContainer $sideMenuOpen={sideMenuOpen}>
          <HoCNavLinkSmallDevice
            setShowSide={setShowSide}
            navLinksData={navLinksData}
          />
        </AsideNavContainer>

        <SocialMedia />
      </Aside>
    </NavSideMenu>
  );
}

export default memo(SideMenu);
