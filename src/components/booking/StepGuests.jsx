import { useBooking } from "../../contexts/BookingContext";
import { Box, Typography } from "@mui/material";
import GuestSelector from "../shared/GuestSelector";
import Navigation from "../shared/Navigation";

export default function StepGuests() {
  const { state, dispatch } = useBooking();

  const handlePartySize = (size) => {
    dispatch({ type: "SET_PARTY_SIZE", payload: size });
  };
  const handleContinue = () => {
    dispatch({ type: "START_DATE_SELECTION" });
  };

  return (
    <Box
      sx={{
        mt: 3,
        maxWidth: { xs: "100%", sm: 600, md: 500 }, // Constrain like your existing CSS
        mx: "auto", // Center the content
        px: { xs: 2, sm: 3, md: 2 },
      }}
      className="step-guests"
    >
      <Box
        sx={{
          "&::before": {
            content: '""',
            display: "block",
            width: "60px",
            height: "2px",
            background:
              "linear-gradient(90deg, var(--step-primary), var(--step-primary-light))",
            margin: "0 auto 2rem auto",
            borderRadius: "1px",
          },
        }}
      />
      <Typography
        variant="h4"
        sx={{
          fontFamily: "var(--font-japanese)",
          fontWeight: 300,
          letterSpacing: "2px",
          color: "var(--color-deep-charcoal)",
          textAlign: "center",
          mb: 1,
        }}
      >
        お客様人数
      </Typography>

      <Typography
        variant="h5"
        sx={{
          color: "var(--step-primary)",
          fontWeight: 400,
          textAlign: "center",
          mb: 4,
        }}
      >
        How many guests will be dining?
      </Typography>

      <Box
        sx={{
          background: "var(--step-glass-surface)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius-lg)",
          backdropFilter: "var(--glass-blur-subtle)",
          p: 3,
          mb: 3,
        }}
      >
        <GuestSelector
          value={state.partySize}
          onChange={handlePartySize}
          error={state.error}
          stepColors={{
            primary: "var(--step-primary)",
            primaryLight: "var(--step-primary-light)",
            primaryDark: "var(--step-primary-dark)",
          }}
        />
      </Box>
      <Box
        sx={{
          background: "var(--step-primary-bg)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius)",
          p: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
          Large parties:
        </Typography>
        <Typography variant="body2">
          For groups of 9 or more guests, please call us directly at{" "}
          <Typography
            component="a"
            href="tel:+46123456789"
            sx={{
              color: "var(--step-primary)",
              fontWeight: 500,
            }}
          >
            +46 123 456 789
          </Typography>{" "}
          to ensure the best seating arrangement.
        </Typography>
      </Box>
      <Navigation
        currentStep={state.currentStep}
        onContinue={handleContinue}
        continueLabel="Continue To Select A Date"
        canContinue={!!state.partySize}
      />
    </Box>
  );
}
