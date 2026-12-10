
import styled from "styled-components";

import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";

export const ExperienceContainer = styled(Section)`
  width: 100%;

  padding-block: ${({ theme }) =>
    theme.layout.sectionSpacing.mobile};

  @media ${breakpoints.media_screens.landscape_tablet} {
    padding-block: ${({ theme }) =>
      theme.layout.sectionSpacing.desktop};
  }
`;

export const ExperienceTimeline = styled.ol`
  position: relative;

  display: flex;
  flex-direction: column;

  gap: ${({ theme }) => theme.spacing.xl};

  width: 100%;

  margin: 0;
  padding: 0 0 0 8px;

  list-style: none;

  &::before {
    content: "";

    position: absolute;

    top: 37px;
    bottom: 0;
    left: 7px;

    width: 2px;

    background-color: ${({ theme }) =>
      theme.colors.border};
  }

  @media ${breakpoints.media_screens.portrait_tablet} {
    gap: ${({ theme }) => theme.spacing["2xl"]};
  }
`;
