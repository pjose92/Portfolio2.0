
import Link from "next/link";
import { NavLogoContainer } from "./NavLogo.styles";

function NavLogo() {
  return (
    <NavLogoContainer>
      <Link href="/#home" aria-label="Jose Perez Guerrero — Home">
        JP<span className="logo-accent">.</span>
      </Link>
    </NavLogoContainer>
  );
}

export default NavLogo;
