import styled from "styled-components";
import breakpoints from "@/styles/breakpoints";

const Container = styled.div`
  margin: 0 auto;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};

  padding: 0 ${({ theme }) => theme.layout.padding.mobile};

  @media ${breakpoints.media_screens.portrait_tablet} {
    padding: 0 ${({ theme }) => theme.layout.padding.tablet};
  }

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding: 0 ${({ theme }) =>
      theme.layout.padding.landscapeTablet};
  }

  @media ${breakpoints.media_screens.small_desktop} {
    padding: 0 ${({ theme }) => theme.layout.padding.desktop};
  }
`;

export default Container;
