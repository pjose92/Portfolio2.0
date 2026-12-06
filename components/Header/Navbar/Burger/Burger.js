import {
  NavBurgerContainer,
  NavBurgerInner,
  NavBurgerLines,
} from "./Burger.styles";

import React from "react";

function Burger({ toggle, sideMenuOpen }) {
  return (
    <NavBurgerContainer
      type="button"
      onClick={toggle}
      aria-label={sideMenuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={sideMenuOpen}
      aria-controls="mobile-navigation"
    >
      <NavBurgerInner $sideMenuOpen={sideMenuOpen}>
        <NavBurgerLines $sideMenuOpen={sideMenuOpen} />
      </NavBurgerInner>
    </NavBurgerContainer>
  );
}

export default React.memo(Burger);
