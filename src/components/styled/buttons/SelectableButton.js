import { styled } from "@mui/material/styles";

export const SelectableButton = styled("button")(
  ({ theme, selected, size = "medium" }) => {
    const sizeProps = {
      small: {
        padding: "12px 16px",
        minHeight: "44px",
        fontSize: "0.9rem",
      },
      medium: {
        padding: "var(--button-padding)",
        minHeight: "56px",
        fontSize: "1rem",
      },
      large: {
        padding: "18px 24px",
        minHeight: "64px",
        fontSize: "1.1rem",
      },
    };

    return {
      ...sizeProps[size],
      borderRadius: "var(--border-radius)",
      border: `2px solid ${
        selected
          ? "var(--step-primary, var(--color-primary))"
          : "var(--border-light)"
      }`,
      backgroundColor: selected
        ? "var(--step-primary, var(--color-primary))"
        : "white",
      color: selected ? "white" : "var(--color-text-primary)",
      fontWeight: 600,
      width: "100%",
      cursor: "pointer",
      transition: "var(--transition)",
      fontFamily: "var(--font-primary)",

      "&:hover": {
        backgroundColor: selected
          ? "var(--step-primary, var(--color-primary))"
          : "var(--step-primary-bg, var(--primary-bg))",
        borderColor: "var(--step-primary, var(--color-primary))",
        transform: "translateY(-1px)",
        filter: selected ? "brightness(0.9)" : "none",
      },

      "&:focus": {
        outline: "var(--focus-ring)",
      },

      "&:disabled": {
        opacity: 0.6,
        cursor: "not-allowed",
        transform: "none",
        "&:hover": {
          transform: "none",
          filter: "none",
        },
      },

      // Mobile responsive
      [theme.breakpoints.down("sm")]: {
        ...sizeProps[size === "large" ? "medium" : "small"],
      },
    };
  }
);
