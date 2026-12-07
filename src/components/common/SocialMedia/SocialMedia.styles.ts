import styled from "styled-components";
import breakpoints from "@/styles/breakpoints";
import { socialLinkStyles } from "../SocialLink/SocialLink.styles";

export const SocialMediaContainer = styled.div`
  display: none;

  @media ${breakpoints.media_screens.landscape_tablet} {
    display: block;
    position: fixed;
    bottom: 0;
    left: 2rem;
    right: auto;
    z-index: 10;
    width: 40px;
  }
`;

export const SocialMediaList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;

  ${socialLinkStyles}

  a {
    width: 30px;
    height: 30px;
  }

  &::after {
    content: "";
    display: block;
    width: 1px;
    height: 90px;
    margin: 0 auto;
    margin-block-start: 10px;
    background-color: ${({ theme }) => theme.colors.bar};
  }
`;
