
import type { ReactNode } from "react";
import { Container, MainContainer } from "./Layout.styles";
import { Footer } from "@/components";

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
