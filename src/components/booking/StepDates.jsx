import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { DateCalendar } from "@mui/x-date-pickers";
import { useBooking } from "../../contexts/BookingContext";
import useBookingAPI from "../../hooks/useBookingAPI";
import { ValidationRules } from "../../contexts/BookingContext";
import Navigation from "../shared/Navigation";

export default function StepDates() {
  const { state, dispatch } = useBooking();
  const { retryDateLoading } = useBookingAPI();

  const handleDateSelect = (date) => {
    dispatch({ type: "SET_SELECTED_DATE", payload: date });
  };
  const handleReturn = () => {
    dispatch({ type: "RETURN_TO_PARTY_SIZE" });
  };
  const handleContinue = () => {
    dispatch({ type: "START_TIME_SELECTION" });
  };

  const getDateValidation = (date) => {
    if (ValidationRules.date.isRestaurantClosed(date)) {
      return {
        disabled: true,
        reason: "Restaurant closed on Sundays (定休日)",
      };
    }

    if (ValidationRules.date.isPastDate(date)) {
      return {
        disabled: true,
        reason: "Cannot book in the past",
      };
    }

    if (ValidationRules.date.isOutsideBookingWindow(date)) {
      return {
        disabled: true,
        reason: "Booking window: 3 months maximum",
      };
    }

    if (ValidationRules.date.isDateUnavailable(date, state.availableDates)) {
      return {
        disabled: true,
        reason: `No tables available for ${state.partySize} guests`,
      };
    }

    return { disabled: false, reason: "Available for booking" };
  };

  return (
    <Box
      className="step-dates"
      sx={{ mt: 3, maxWidth: 600, mx: "auto", position: "relative" }}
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
          mb: 1,
          textAlign: "center",
        }}
      >
        日付を選択
      </Typography>
      <Typography
        variant="h5"
        sx={{
          color: "var(--step-primary)",
          fontWeight: 400,
          mb: 1,
          textAlign: "center",
        }}
      >
        Select Your Date
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 4, textAlign: "center" }}
      >
        Party of {state.partySize} {state.partySize == 1 ? "guest" : "guests"}
      </Typography>

      {state.isLoadingDates && state.availableDates.length > 0 && (
        <Box display="flex" alignItems="center" justifyContent="center" my={4}>
          <CircularProgress size={24} sx={{ mr: 2 }} />
          <Typography>Finding available dates...</Typography>
        </Box>
      )}
      {state.error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {state.error}
          <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
            <Button onClick={retryDateLoading} size="small" variant="outlined">
              Try Again
            </Button>
            <Button href="tel:+46123456789" size="small" variant="outlined">
              Call Restaurant
            </Button>
          </Box>
        </Alert>
      )}
      {!state.isLoadingDates && !state.error && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 4,
          }}
        >
          <DateCalendar
            value={state.selectedDate}
            onChange={handleDateSelect}
            shouldDisableDate={(date) => getDateValidation(date).disabled}
            showDaysOutsideCurrentMonth
            sx={{
              maxWidth: "100%",
              p: 1,
            }}
          />
        </Box>
      )}

      <Navigation
        currentStep={state.currentStep}
        onBack={handleReturn}
        onContinue={handleContinue}
        continueLabel="Continue To Select A Time"
        backLabel="Back"
        canContinue={!!state.selectedDate}
      />
    </Box>
  );
}
