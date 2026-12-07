import styled from "styled-components";
import ContentContainer from "@/components/ui/Container";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const MainContainer = styled(ContentContainer).attrs({
  as: "main",
})`
  counter-reset: section 0;
  min-height: 100vh;
`;
