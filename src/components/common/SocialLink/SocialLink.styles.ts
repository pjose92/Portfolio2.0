import { css } from "styled-components";

export const socialLinkStyles = css`
  svg {
    height: fit-content;
    width: fit-content;
    fill: white;
  }

  a {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;

    &:hover::before {
      transform: scale(1.2);
      filter: blur(3px);
    }

    &::before {
      position: absolute;
      content: "";
      top: 0;
      left: 0;
      height: 100%;
      width: 100%;
      border-radius: ${({ theme }) =>
        theme.borderRadius.circle};
      z-index: -12;
      transform: scale(0.9);
    }
  }
`;
