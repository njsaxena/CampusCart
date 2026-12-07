// Nikhil: Central design tokens shared by styled components.
export const campusCartTheme = {
  colors: {
    canvas: "#f4f6f3",
    surface: "#ffffff",
    ink: "#19241f",
    muted: "#68736d",
    line: "#e1e7e2",
    scarlet: "#cc0000",
    scarletHover: "#a90000",
    scarletWash: "#fff0ef",
    green: "#315d48",
    greenWash: "#eaf1ec",
    yellow: "#e7c94d",
    placeholder: "#edf1ed",
  },
  fonts: {
    body: "Arial, Helvetica, sans-serif",
    display: "Georgia, 'Times New Roman', serif",
  },
  radii: {
    small: "4px",
    medium: "7px",
    large: "10px",
  },
};

export type CampusCartTheme = typeof campusCartTheme;