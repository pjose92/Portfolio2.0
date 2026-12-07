import type { ReactNode } from "react";
import Footer from "../Footer/Footer";
import { Container, MainContainer } from "./Layout.styles";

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
      <MainContainer>{children}</MainContainer>

      {!noFooter && <Footer />}
    </Container>
  );
}

export default Layout;
