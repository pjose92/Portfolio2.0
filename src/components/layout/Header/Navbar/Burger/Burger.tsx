
import { memo } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import type { BurgerProps } from "@/types";

import {
  NavBurgerContainer,
  NavBurgerInner,
} from "./Burger.styles";

function Burger({ toggle, sideMenuOpen }: BurgerProps) {
  return (
    <NavBurgerContainer
      id="mobile-navigation-toggle"
      type="button"
      onClick={toggle}
      aria-label={
        sideMenuOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      }
      aria-expanded={sideMenuOpen}
      aria-controls="mobile-navigation"
    >
      <NavBurgerInner
        $sideMenuOpen={sideMenuOpen}
        aria-hidden="true"
      >
        {sideMenuOpen ? <FiX /> : <FiMenu />}
      </NavBurgerInner>
    </NavBurgerContainer>
  );
}

export default memo(Burger);
