import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
} from "@mui/material";
import { useBooking } from "../../contexts/BookingContext";
import useBookingAPI from "../../hooks/useBookingAPI";
import TimeSelection from "../shared/TimeSelection";
import Navigation from "../shared/Navigation";

export default function StepTimes() {
  const { state, dispatch } = useBooking();
  const { retryTimeLoading } = useBookingAPI();

  const handleTimeSelect = (time) => {
    dispatch({ type: "SET_SELECTED_TIME", payload: time });
  };

  const handleReturn = () => {
    dispatch({ type: "RETURN_TO_DATE_SELECTION" });
  };

  const handleContinue = () => {
    dispatch({ type: "START_TABLE_SELECTION" });
  };

  const formatSelectedDate = () => {
    return state.selectedDate?.format("dddd, D MMMM YYYY");
  };

  return (
    <Box className="step-times" sx={{ mt: 3 }}>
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
        時間選択
      </Typography>
      <Typography
        variant="h5"
        sx={{
          color: "var(--step-primary)",
          fontWeight: 400,
          textAlign: "center",
          mb: 1,
        }}
      >
        Select Your Time
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3, textAlign: "center" }}
      >
        {formatSelectedDate()} • Party of {state.partySize}{" "}
        {state.partySize === 1 ? "guest" : "guests"}
      </Typography>
      <Typography
        variant="h6"
        gutterBottom
        sx={{
          mb: 2,
          fontWeight: 500,
          fontFamily: "var(--font-japanese)",
        }}
      >
        Available Time Slots
      </Typography>

      {/* Loading State */}
      {state.isLoadingTimes && (
        <Box display="flex" alignItems="center" justifyContent="center" my={4}>
          <CircularProgress size={24} sx={{ mr: 2 }} />
          <Typography>Finding available times...</Typography>
        </Box>
      )}

      {/* Error State */}
      {state.error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {state.error}
          <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
            <Button onClick={retryTimeLoading} size="small" variant="outlined">
              Try Again
            </Button>
            <Button onClick={handleReturn} size="small" variant="outlined">
              Change Date
            </Button>
            <Button href="tel:+46123456789" size="small" variant="outlined">
              Call Restaurant
            </Button>
          </Box>
        </Alert>
      )}

      {/* No Times Available */}
      {!state.isLoadingTimes &&
        !state.error &&
        state.availableTimes.length === 0 && (
          <Box
            sx={{
              background: "var(--step-glass-surface)",
              border: "1px solid var(--step-glass-border)",
              borderRadius: "var(--border-radius-lg)",
              p: 3,
              textAlign: "center",
              my: 3,
            }}
          >
            <Typography variant="h6" gutterBottom>
              No times available
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Unfortunately, no time slots are available for{" "}
              {formatSelectedDate()}
            </Typography>
            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
              <Button onClick={handleReturn} variant="contained">
                Choose Different Date
              </Button>
              <Button href="tel:+46123456789" variant="outlined">
                Call Restaurant
              </Button>
            </Box>
          </Box>
        )}

      {/* Time Selection Grid */}
      {!state.isLoadingTimes &&
        !state.error &&
        state.availableTimes.length > 0 && (
          <Box
            sx={{
              background: "var(--step-glass-surface)",
              border: "1px solid var(--step-glass-border)",
              borderRadius: "var(--border-radius-lg)",
              backdropFilter: "var(--glass-blur-subtle)",
              p: 3,
              mb: 3,
              "&::-webkit-scrollbar": {
                width: "8px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "var(--glass-content-surface)",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "var(--step-glass-surface)",
                borderRadius: "4px",
                "&:hover": {
                  backgroundColor: "#a56c4d",
                },
              },
            }}
          >
            <TimeSelection
              availableTimes={state.availableTimes}
              selectedTime={state.selectedTime}
              onTimeSelect={handleTimeSelect}
              stepColors={{
                primary: "var(--step-primary)",
                primaryBg: "var(--step-primary-bg)",
                primaryBorder: "var(--step-glass-border)",
              }}
            />
          </Box>
        )}

      {/* Navigation */}
      <Navigation
        currentStep={state.currentStep}
        onBack={handleReturn}
        onContinue={handleContinue}
        canContinue={!!state.selectedTime}
        continueLabel="Continue To Choose A Table"
      />
    </Box>
  );
}
