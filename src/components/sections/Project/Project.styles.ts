import { transitionAll } from "@/styles/transitions";
import styled from "styled-components";

export const ProjectSection = styled.section`
  max-width: 1000px;
  min-height: 40vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  word-break: keep-all;
  padding: 50px 0;
`;

export const ProjectContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
`;

export const ProjectArticle = styled.article`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  padding: 1rem;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
`;

export const ProjectTitle = styled.h3`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  color: black;
  & > a {
    color: ${(props) => props.theme.colors.text};
  }
  transition: ${transitionAll};
  &:hover {
    & > a {
      color: ${(props) => props.theme.colors.hover_link};
      outline: none;
    }
  }
`;

export const ProjectTitleMd = styled.h4`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  color: black;
`;

export const ProjectType = styled.p`
  color: ${(props) => props.theme.colors.text_secondary};
  font-weight: 400;
  font-size: 14px;
  text-align: center;
  font-family: ${(props) => props.theme.fonts.mono};
`;

export const ProjectPreview = styled.div`
  position: relative;
`;

export const ProjectDescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ProjectDescription = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 0.5rem;
  & > p {
    font-weight: 400;
    font-size: 14px;
  }
`;

export const ProjectButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;

  a {
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    background-color: #f0f0f0;
    color: #111;
    font-weight: 500;
    transition: background 0.3s ease;

    &:hover {
      background-color: #111;
      color: #fff;
    }
  }
`;

export const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
`;

export const ProjectTag = styled.span`
  background-color: #182030;
  box-shadow: inset 0 0 0 1px #246;
  color: white;
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 0.8rem;
  border: none;
  border-radius: 30px;
  padding: 2px 8px;
  margin: 1px 2px;
  &:hover {
    background-color: white;
    color: black;
  }
`;

export const TabContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 0.5rem 1.25rem;
  font-size: 1rem;
  font-weight: 500;
  border: 2px solid black;
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  border-radius: 9999px;
  transition: all 0.2s ease-in-out;
  cursor: pointer;

  &:hover {
    background: ${({ $active }) => ($active ? "#111" : "black")};
    color: ${({ $active }) => ($active ? "#fff" : "#fff")};
    transform: scale(1.03);
  }

  &:focus {
    outline: none;
    border-color: #111;
  }
`;

export const ComingSoonMessage = styled.p`
  font-size: 1.25rem;
  margin-top: 1rem;
  color: #777;
  text-align: center;
`;
