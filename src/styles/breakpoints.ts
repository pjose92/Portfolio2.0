import { viewport } from "@/styles/theme/tokens";

const minWidth = (width: number): string =>
  `screen and (min-width: ${width}px)`;

const breakpoints = {
  media_screens: {
    portrait_phone: minWidth(viewport.portraitPhone),
    landscape_phone: minWidth(viewport.landscapePhone),
    portrait_tablet: minWidth(viewport.portraitTablet),
    landscape_tablet: minWidth(viewport.landscapeTablet),
    small_desktop: minWidth(viewport.smallDesktop),
    desktop: minWidth(viewport.desktop),
  },

  px_sizes: {
    portrait_phone: String(viewport.portraitPhone),
    landscape_phone: String(viewport.landscapePhone),
    portrait_tablet: String(viewport.portraitTablet),
    landscape_tablet: String(viewport.landscapeTablet),
    small_desktop: String(viewport.smallDesktop),
    desktop: String(viewport.desktop),
  },
};

export default breakpoints;
