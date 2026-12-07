import styled from "styled-components";
import { transitionAll } from "@/styles/transitions";
import breakpoints from "@/styles/breakpoints";
import { socialLinkStyles } from "@/components/common/SocialLink/SocialLink.styles";

export const FooterContainer = styled.footer`
  display: flex;
  align-items: center;
  flex-direction: column;
  height: auto;
  min-height: 80px;
  padding: 10px;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.mono};
`;

export const FooterLink = styled.a`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  text-decoration-skip-ink: auto;
  cursor: pointer;
  transition: ${transitionAll};

  &:hover {
    color: ${({ theme }) => theme.colors.hover_link};
  }

  p {
    line-height: 2;
    font-size: inherit;
  }
`;

export const FooterSocialContainer = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  margin: 0 auto 10px;

  ${socialLinkStyles}

  @media ${breakpoints.media_screens.landscape_tablet} {
    display: none;
  }
`;
