import Badge from "@/components/ui/Badge";
import Section from "@/components/ui/Section";
import breakpoints from "@/styles/breakpoints";
import { transitionAll } from "@/styles/transitions";
import styled from "styled-components";

export const ExperienceContainer = styled(Section)`
  min-height: 80vh;
  word-break: keep-all;
`;

export const ExperienceArticle = styled.article`
  display: block;
  p {
    margin-block-end: 15px;
  }
  @media ${breakpoints.media_screens.landscape_tablet} {
    display: grid;
    grid-template-columns: 3fr minmax(250px, 2fr);
    gap: 50px;
  }
  .experience-summary {
    display: block;
    & > p {
      font-size: 0.9rem;
    }
  }
`;

export const ExperienceHighlight = styled.a`
  display: inline-block;
  text-decoration: none;
  text-decoration-skip-ink: auto;
  position: relative;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text_secondary};
  transition: ${transitionAll};
  &:hover {
    font-style: italic;
    &:after {
      width: 100%;
    }
  }
  &:after {
    content: "";
    display: block;
    width: 0px;
    height: 1px;
    position: relative;
    bottom: 0.15em;
    background-color: ${(props) => props.theme.colors.text_secondary};
    transition: ${transitionAll};
    opacity: 0.5;
  }
`;

export const ExperienceHashtag = styled(Badge).attrs({
  as: "a",
  $size: "md",
})`
  height: 100%;
  width: 100%;
`;
