import styled from "styled-components";
import { transitionAll } from "@/styles/transitions";

export type BadgeSize = "sm" | "md";

const Badge = styled.span<{ $size?: BadgeSize }>`
  display: inline;
  background-color: #182030;
  box-shadow: inset 0 0 0 1px #246;
  color: white;

  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8rem;

  appearance: none;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.pill};

  padding: ${({ $size = "sm" }) =>
    $size === "md" ? "6px 8px" : "2px 8px"};

  transition: ${transitionAll};

  &:hover {
    background-color: white;
    color: black;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.hover_link};
    outline-offset: 3px;
  }
`;

export default Badge;
