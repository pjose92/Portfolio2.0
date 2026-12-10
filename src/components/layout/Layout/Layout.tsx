
import type { ReactNode } from "react";

import Footer from "../Footer/Footer";

import {
  Container,
  MainContainer,
} from "./Layout.styles";

interface LayoutProps {
  noFooter?: boolean;
  children: ReactNode;
}

function Layout({
  noFooter = false,
  children,
}: LayoutProps) {
  return (
    <Container id="wrapper">
      <MainContainer
        id="main-content"
        tabIndex={-1}
      >
        {children}
      </MainContainer>

      {!noFooter && <Footer />}
    </Container>
  );
}

export default Layout;
