import { createTheme } from "@mui/material/styles";

export const japaneseTheme = createTheme({
  palette: {
    primary: { main: "#b67c57" },
    text: { primary: "#2b2620", secondary: "#343128" },
  },
  typography: {
    fontFamily: '"Inter","Noto Sans JP", system-ui, -apple-system, sans-serif',
  },
  components: {
    MuiDateCalendar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          border: "1px solid rgba(123, 114, 85, 0.2)",
          padding: "1rem",
          boxShadow: "0 4px 12px rgba(52, 49, 40, 0.08)",
          width: "100%",

          "@media (max-width: 600px)": {
            padding: "0.75rem",
            fontSize: "0.875rem",
          },
        },
      },
    },
    MuiPickersDay: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          fontSize: "0.875rem",

          "@media (max-width: 600px)": {
            fontSize: "0.8rem",
            minHeight: "36px",
            minWidth: "36px",
          },

          "@media (min-width: 768px)": {
            fontSize: "0.9rem",
            minHeight: "40px",
            minWidth: "40px",
          },
          "&:hover": {
            backgroundColor: "rgba(182, 124, 87, 0.1)",
            transform: "translateY(-1px)",

            "@media (hover: none)": {
              transform: "none",
            },
          },
          "&.Mui-selected": {
            backgroundColor: "#b67c57 !important",
            color: "#ffffff",
            fontWeight: 600,
          },
          "&.Mui-disabled": {
            color: "rgba(139, 111, 99, 0.4)",
            position: "relative",
            "&::after": {
              content: '""',
              position: "absolute",
              top: "50%",
              left: "20%",
              right: "20%",
              height: "1px",
              backgroundColor: "rgba(139, 111, 99, 0.4)",
            },
          },
        },
      },
    },
    MuiPickersCalendarHeader: {
      styleOverrides: {
        root: {
          paddingLeft: "0.5rem",
          paddingRight: "0.5rem",
          marginBottom: "0.75rem",
          "@media (min-width: 768px)": {
            paddingLeft: "1rem",
            paddingRight: "1rem",
            marginBottom: "1rem",
          },
        },
        label: {
          color: "#2b2620",
          fontSize: "1rem",
          fontWeight: 500,
          "@media (min-width: 768px)": {
            fontSize: "1.1rem",
          },
        },
      },
    },
  },
});
