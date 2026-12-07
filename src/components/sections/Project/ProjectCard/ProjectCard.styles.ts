import styled from "styled-components";
import Badge from "@/components/ui/Badge";
import { transitionAll } from "@/styles/transitions";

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

export const ProjectTag = styled(Badge)`
  margin: 1px 2px;
`;
