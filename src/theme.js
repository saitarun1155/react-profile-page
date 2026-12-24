import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#635bff", dark: "#4b43d0", light: "#ebeaff" },
    secondary: { main: "#13b8a6" },
    background: { default: "#e8edf5", paper: "#ffffff" },
    text: { primary: "#172033", secondary: "#677287" },
    divider: "#e9ecf2",
  },
  shape: { borderRadius: 20 },
  typography: {
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif',
    body1: {
      fontSize: "clamp(1rem, 0.96rem + 0.16vw, 1.125rem)",
      lineHeight: 1.7,
    },
    body2: {
      fontSize: "clamp(0.9rem, 0.87rem + 0.12vw, 1rem)",
      lineHeight: 1.65,
    },
    h1: {
      fontFamily: '"Bricolage Grotesque", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.04em",
    },
    h2: {
      fontFamily: '"Bricolage Grotesque", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.025em",
    },
    h3: {
      fontFamily: '"Bricolage Grotesque", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          width: "100%",
          maxWidth: "100%",
          overflowX: "hidden",
          scrollBehavior: "smooth",
        },
        body: {
          width: "100%",
          maxWidth: "100%",
          overflowX: "hidden",
          backgroundImage:
            "radial-gradient(ellipse at 88% 0%, rgba(99, 91, 255, 0.12), transparent 34%), radial-gradient(ellipse at 0% 55%, rgba(19, 184, 166, 0.075), transparent 32%), linear-gradient(135deg, #edf1f8 0%, #e5ebf4 52%, #e9eaf5 100%)",
          backgroundAttachment: "fixed",
        },
        "#root": {
          width: "100%",
          maxWidth: "100%",
          minWidth: 0,
          overflowX: "hidden",
        },
        "::selection": { backgroundColor: "#dcd9ff", color: "#172033" },
        "@media (prefers-reduced-motion: reduce)": {
          html: { scrollBehavior: "auto" },
          "*, *::before, *::after": { scrollBehavior: "auto !important" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none", borderRadius: 20 },
        outlined: {
          borderColor: "#e3e7f0",
          boxShadow: "0 8px 28px rgba(27, 39, 67, 0.045)",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 12 } },
    },
  },
});

export default theme;
