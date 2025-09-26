import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const GridContainer = styled(Box)(
  ({ theme, columns = { mobile: 2, tablet: 3, desktop: 3 } }) => ({
    display: "grid",
    gap: "12px",
    gridTemplateColumns: `repeat(${columns.mobile}, 1fr)`,

    [theme.breakpoints.up("sm")]: {
      gridTemplateColumns: `repeat(${columns.tablet}, 1fr)`,
    },

    [theme.breakpoints.up("md")]: {
      gridTemplateColumns: `repeat(${columns.desktop}, 1fr)`,
    },
  })
);
