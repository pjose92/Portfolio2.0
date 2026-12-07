import styled from "styled-components";

const Section = styled.section`
  position: relative;
  max-width: ${({ theme }) => theme.layout.sectionMaxWidth};
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export default Section;
