
import { memo, useCallback } from "react";
import type { HeaderProps } from "@/types";

import { HeaderContainer } from "./Header.styles";
import breakpoints from "@/styles/breakpoints";
import navLinksData from "@/config/navLinksData";
import SideMenu from "./SideMenu/SideMenu";
import Navbar from "./Navbar/Navbar";
import { useHeaderStyle } from "@/hooks";

function Header({ activeLink }: HeaderProps) {
  const { isTop, showSide, setShowSide } = useHeaderStyle({
    sideMenu: false,
    top: true,
    sizeThreshold: Number(
      breakpoints.px_sizes.landscape_tablet
    ),
  });

  // Toggle the mobile navigation menu.
  const toggleSideMenu = useCallback(() => {
    setShowSide((prevState) => !prevState);
  }, [setShowSide]);

  return (
    <HeaderContainer $isTop={isTop}>
      <Navbar
        toggleSideMenu={toggleSideMenu}
        sideMenuOpen={showSide}
        navLinksData={navLinksData}
        activeLink={activeLink}
      />

      <SideMenu
        sideMenuOpen={showSide}
        setShowSide={setShowSide}
        navLinksData={navLinksData}
      />
    </HeaderContainer>
  );
}

export default memo(Header);
