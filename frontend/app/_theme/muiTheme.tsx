import { createTheme } from "@mui/material/styles";

import "@fontsource/barlow/300.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    "text-xs": React.CSSProperties;
    "text-sm": React.CSSProperties;
    "text-base": React.CSSProperties;
    "text-lg": React.CSSProperties;
    "text-xl": React.CSSProperties;
    "text-2xl": React.CSSProperties;
    "text-3xl": React.CSSProperties;
    "text-4xl": React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    "text-xs"?: React.CSSProperties;
    "text-sm"?: React.CSSProperties;
    "text-base"?: React.CSSProperties;
    "text-lg"?: React.CSSProperties;
    "text-xl"?: React.CSSProperties;
    "text-2xl"?: React.CSSProperties;
    "text-3xl"?: React.CSSProperties;
    "text-4xl"?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    "text-xs": true;
    "text-sm": true;
    "text-base": true;
    "text-lg": true;
    "text-xl": true;
    "text-2xl": true;
    "text-3xl": true;
    "text-4xl": true;
  }
}

const theme = createTheme({
  typography: {
    htmlFontSize: 16,
    fontFamily: "Barlow",
    "text-4xl": {
      fontSize: 36,
      lineHeight: "40px",
    },
    "text-3xl": {
      fontSize: 30,
      lineHeight: "36px",
    },
    "text-2xl": {
      fontSize: 24,
      lineHeight: "32px",
    },
    "text-xl": {
      fontSize: 20,
      lineHeight: "28px",
    },
    "text-lg": {
      fontSize: 18,
      lineHeight: "28px",
    },
    "text-base": {
      fontSize: 16,
      lineHeight: "24px",
    },
    "text-sm": {
      fontSize: 14,
      lineHeight: "20px",
    },
    "text-xs": {
      fontSize: 12,
      lineHeight: "16px",
    },
    button: {
      textTransform: "none",
    },
  },
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          "text-xs": "p",
          "text-sm": "p",
          "text-base": "p",
          "text-lg": "p",
          "text-xl": "p",
          "text-2xl": "p",
          "text-3xl": "p",
          "text-4xl": "p",
        },
      },
      styleOverrides: {
        root: {
          fontFamily: "Barlow",
        },
      },
    },
  },
});

export default theme;
