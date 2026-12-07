import "styled-components";
import type { AppTheme } from "@/styles/theme";

declare module "styled-components" {
  // Extend the library's theme interface with our application theme.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}