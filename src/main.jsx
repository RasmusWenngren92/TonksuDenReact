import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { japaneseTheme } from "./theme/muiTheme.js";
import { ThemeProvider } from "@mui/material";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={japaneseTheme}>
      <App />
    </ThemeProvider>
  </StrictMode>
);
