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
}: SideMenuProps) {
  return (
    <NavSideMenu
      id="mobile-navigation"
      $sideMenuOpen={sideMenuOpen}
      aria-hidden={!sideMenuOpen}
      inert={!sideMenuOpen}
    >
      <Aside>
        <AsideNavContainer $sideMenuOpen={sideMenuOpen}>
          <NavigationList
            links={navLinksData}
            List={AsideNavList}
            ListItem={AsideNavListItem}
            onNavigate={() => setShowSide(false)}
          />
        </AsideNavContainer>

        <SocialMedia />
      </Aside>
    </NavSideMenu>
  );
}

export default memo(SideMenu);
