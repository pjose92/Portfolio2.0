import Section from "@/components/ui/Section";
import styled from "styled-components";

export const ProjectSection = styled(Section)`
  min-height: 40vh;
  word-break: keep-all;
  padding: 50px 0;
`;

export const ProjectContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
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
