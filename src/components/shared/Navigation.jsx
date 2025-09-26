import { Box, Button } from "@mui/material";

export default function Navigation({
  onBack,
  onContinue,
  backLabel = "Back",
  continueLabel = "Continue",
  canContinue = true,
  currentStep = null,
}) {
  const showBackButton = currentStep > 0;
  return (
    <Box
      sx={{
        background: "var(--color-background)",
        borderTop: "1px solid var(--border-subtle)",
        p: 3,
        mt: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: showBackButton ? "space-between" : "center",
        }}
      >
        {showBackButton && (
          <Button onClick={onBack} variant="outlined">
            {backLabel}
          </Button>
        )}
        <Button
          onClick={onContinue}
          disabled={!canContinue}
          variant="contained"
        >
          {continueLabel}
        </Button>
      </Box>
    </Box>
  );
}
