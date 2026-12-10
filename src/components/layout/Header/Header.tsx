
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

  const toggleSideMenu = useCallback(() => {
    setShowSide((previousState) => !previousState);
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
        activeLink={activeLink}
      />
    </HeaderContainer>
  );
}

export default memo(Header);
