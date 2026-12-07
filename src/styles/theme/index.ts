import {
  spacing,
  typography,
  borderRadius,
  layout,
  viewport,
} from "./tokens";

const theme = {
  fonts: {
    title: "'Poppins', sans-serif",
    main: "'Open Sans', sans-serif",
    mono: "'Space Mono', sans-serif",
  },

  colors: {
    background: "white",
    scrollbar: "hsl(215deg 29% 16%)",
    selection_background: "hsl(215deg 33% 36%)",
    selection_color: "hsl(215deg 25% 96%)",
    landing: "white",
    text: "black",
    text_slate: "red",
    text_slate_blue: "black",
    bar: "black",
    title_after_bar: "green",
    text_secondary: "black",
    hover_link: "#1E90FF",
    hover_button: "black",
    numbering: "black",
    navbar_aside: "white",
    navbar_box_shadow: "black",
    navbar_inner_scrolled: "white",
    navbar_bar_burger: "black",
    linkedInButton: "#0177b5",
    stackOverflowButton: "#ff4e00",
    githubButton: "#444",
  },

  spacing,
  typography,
  borderRadius,
  layout,
  viewport,
};

export type AppTheme = typeof theme;

export default theme;
