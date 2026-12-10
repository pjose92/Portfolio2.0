
import { memo } from "react";
import type { SideMenuProps } from "@/types";

import SocialMedia from "./NavSocialMedia/NavSocialMedia";
import NavigationList from "../NavigationList";

import {
  NavSideMenu,
  Aside,
  AsideNavContainer,
  AsideNavList,
  AsideNavListItem,
} from "./SideMenu.styles";

function SideMenu({
  sideMenuOpen,
  setShowSide,
  navLinksData,
  activeLink,
}: SideMenuProps) {
  return (
    <NavSideMenu
      id="mobile-navigation"
      $sideMenuOpen={sideMenuOpen}
      aria-hidden={!sideMenuOpen}
      inert={!sideMenuOpen}
    >
      <Aside>
        <AsideNavContainer aria-label="Mobile navigation">
          <NavigationList
            links={navLinksData}
            List={AsideNavList}
            ListItem={AsideNavListItem}
            activeLink={activeLink}
            onNavigate={() => setShowSide(false)}
          />
        </AsideNavContainer>

        <SocialMedia />
      </Aside>
    </NavSideMenu>
  );
}

export default memo(SideMenu);
