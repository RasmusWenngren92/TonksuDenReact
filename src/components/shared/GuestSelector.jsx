import { Box, Typography, Alert } from "@mui/material";
import { SelectableButton, GridContainer } from "../styled";

export default function GuestSelector({ value, onChange, error }) {
  const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8];

  const handleGuestClick = (guestCount) => {
    onChange(guestCount);
  };

  return (
    <Box>
      <GridContainer columns={{ mobile: 2, tablet: 3, desktop: 3 }}>
        {guestOptions.map((guestCount) => (
          <SelectableButton
            key={guestCount}
            selected={value === guestCount}
            onClick={() => handleGuestClick(guestCount)}
            size="medium"
            role="radio"
            aria-checked={value === guestCount}
            aria-label={`${guestCount} ${
              guestCount === 1 ? "guest" : "guests"
            }`}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6" component="div" sx={{ lineHeight: 1.2 }}>
                {guestCount}
              </Typography>
              <Typography
                variant="caption"
                component="div"
                sx={{ opacity: 0.8 }}
              >
                {guestCount === 1 ? "Guest" : "Guests"}
              </Typography>
            </Box>
          </SelectableButton>
        ))}
      </GridContainer>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
    </Box>
  );
}
