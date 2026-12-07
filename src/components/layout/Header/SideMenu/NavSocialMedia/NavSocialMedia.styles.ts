import styled from "styled-components";
import { socialLinkStyles } from "@/components/common/SocialLink/SocialLink.styles";

export const AsideSocialContainer = styled.div`
  grid-area: social;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  width: 75%;
  margin: auto;

  ${socialLinkStyles}
`;
