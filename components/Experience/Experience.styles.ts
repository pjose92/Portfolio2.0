import breakpoints from "@/styles/breakpoints";
import { transitionAll } from "@/styles/transitions";
import styled from "styled-components";

export const ExperienceContainer = styled.section`
  max-width: 1000px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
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

export const ExperienceHashtag = styled.a`
  background-color: #182030;
  box-shadow: inset 0 0 0 1px #246;
  color: white; //#9daccc;
  /* border: 1px solid transparent; */
  /* border-radius: 6px; */
  /* padding: 0 5px; */
  display: inline;
  /* transition: ${transitionAll}; */
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 0.8rem;
  appearance: none;
  border: none;
  border-radius: 30px;
  padding: 6px 8px;
  height: 100%;
  width: 100%;
  &:hover {
    background-color: white; //#273045;
    color: black;
  }
`;
