import { Box, Typography, Button } from "@mui/material";
import { SelectableButton, GridContainer } from "../styled";

export default function TimeSelection({
  availableTimes,
  selectedTime,
  onTimeSelect,
  isLoading = false,
}) {
  // Handle time slot selection
  const handleTimeClick = (time) => {
    if (isLoading) return;
    onTimeSelect(time);
  };

  // Check if we have available times
  if (!availableTimes || availableTimes.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 4 }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No Available Times
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Please select a different date to see available time slots.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <GridContainer columns={{ mobile: 2, tablet: 3, desktop: 3 }}>
        {availableTimes.map((time) => (
          <SelectableButton
            key={time}
            selected={selectedTime === time}
            onClick={() => handleTimeClick(time)}
            disabled={isLoading}
            size="medium"
            role="radio"
            aria-checked={selectedTime === time}
            aria-label={`Select ${time}`}
          >
            {time}
          </SelectableButton>
        ))}
      </GridContainer>
    </Box>
  );
}
