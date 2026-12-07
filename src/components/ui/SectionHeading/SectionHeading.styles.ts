import styled from "styled-components";

export const StyledSectionHeading = styled.h2`
  display: flex;
  align-items: center;
  position: relative;
  margin-block-end: 30px;
  width: 100%;
  white-space: nowrap;
  font-size: ${({ theme }) => theme.typography.h1};

  &::before {
    position: relative;
    counter-increment: section 1;
    content: "0" counter(section) ".";
    margin-right: 10px;
    color: ${({ theme }) => theme.colors.numbering};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 400;
    font-size: 1.2rem;
  }

  &::after {
    content: "";
    display: block;
    position: relative;
    height: 1px;
    margin-left: 20px;
    width: 100%;
    background-color: ${({ theme }) =>
      theme.colors.title_after_bar};
  }
`;
