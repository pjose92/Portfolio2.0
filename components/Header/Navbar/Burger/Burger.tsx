
import { memo } from "react";
import type { BurgerProps } from "@/types";

import {
  NavBurgerContainer,
  NavBurgerInner,
  NavBurgerLines,
} from "./Burger.styles";

function Burger({ toggle, sideMenuOpen }: BurgerProps) {
  return (
    <NavBurgerContainer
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
      <NavBurgerInner $sideMenuOpen={sideMenuOpen}>
        <NavBurgerLines $sideMenuOpen={sideMenuOpen} />
      </NavBurgerInner>
    </NavBurgerContainer>
  );
}

export default memo(Burger);
