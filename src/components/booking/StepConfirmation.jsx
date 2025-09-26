import {
  Box,
  Typography,
  Button,
  Paper,
  Divider,
  Alert,
  CircularProgress,
} from "@mui/material";
import {
  FaUser,
  FaCalendarAlt,
  FaClock,
  FaUtensils,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { useBooking } from "../../contexts/BookingContext";
import useBookingSubmission from "../../hooks/useBookingSubmission";
import { useCallback } from "react";

export default function StepConfirmation() {
  const { state, dispatch } = useBooking();
  const { isSubmitting, submissionError, triggerSubmission } =
    useBookingSubmission();

  const handleReturn = () => {
    dispatch({ type: "RETURN_TO_CUSTOMER_INFO" });
  };

  const handleConfirmBooking = useCallback(() => {
    if (isSubmitting) return;
    triggerSubmission();
  }, [isSubmitting, triggerSubmission]);

  const formatBookingDate = () => {
    return state.selectedDate?.format("dddd, D MMMM YYYY");
  };

  const formatBookingTime = () => {
    return state.selectedTime;
  };

  const getTableDescription = () => {
    if (state.selectedTable?.tableNumber) {
      return `Table ${state.selectedTable.tableNumber}`;
    }
    return "Table assignment";
  };

  const getCustomerName = () => {
    return state.customerInfo?.name || "";
  };

  const getCustomerEmail = () => {
    return state.customerInfo?.email || "";
  };

  const getCustomerPhone = () => {
    return state.customerInfo?.phone || "";
  };

  return (
    <Box clasName="step-confirmation" sx={{ mt: 3 }}>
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
        予約確認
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
        Booking Confirmation
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please review your reservation details before confirming
      </Typography>

      {/* Error Display */}
      {submissionError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {submissionError}
          <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
            <Button
              onClick={handleConfirmBooking}
              size="small"
              variant="outlined"
            >
              Try Again
            </Button>
            <Button href="tel:+46123456789" size="small" variant="outlined">
              Call Restaurant
            </Button>
          </Box>
        </Alert>
      )}

      {/* Booking Summary */}
      <Box
        sx={{
          background: "var(--step-glass-surface)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius-lg)",
          mb: 3,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: 3,
            bgcolor: "primary.main",
            color: "primary.contrastText",
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontFamily: "var(--font-japanese)" }}
          >
            Reservation Summary
          </Typography>
          <Typography variant="body2">
            Tonksu Den - Authentic Japanese Cuisine
          </Typography>
        </Box>

        <Box sx={{ p: 3 }}>
          {/* Date & Time */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <FaCalendarAlt
              style={{
                marginRight: 16,
                color: "var(--step-primary)",
              }}
            />
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                {formatBookingDate()}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                <FaClock
                  style={{
                    marginRight: 8,
                    fontSize: 16,
                    color: "varvar(--step-primary)",
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  {formatBookingTime()}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Party & Table */}
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <FaUser
                style={{
                  marginRight: 16,
                  color: "var(--step-primary)",
                }}
              />
              <Box>
                <Typography variant="subtitle1" fontWeight={600}>
                  {state.partySize} {state.partySize === 1 ? "Guest" : "Guests"}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <FaUtensils
                style={{
                  marginRight: 16,
                  color: "var(--step-primary)",
                }}
              />
              <Box>
                <Typography variant="subtitle1" fontWeight={600}>
                  {getTableDescription()}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Customer Information */}
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              mt: 2,
              fontFamily: "var(--font-japanese)",
            }}
          >
            Contact Information
          </Typography>

          <Box sx={{ display: "grid", gap: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <FaUser
                style={{
                  marginRight: 16,
                  color: "var(--color-text-secondary)",
                  fontSize: 20,
                }}
              />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Name
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {getCustomerName()}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <FaEnvelope
                style={{
                  marginRight: 16,
                  color: "var(--color-text-secondary)",
                  fontSize: 20,
                }}
              />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {getCustomerEmail()}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <FaPhone
                style={{
                  marginRight: 16,
                  color: "var(--color-text-secondary)",
                  fontSize: 20,
                }}
              />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Phone
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {getCustomerPhone()}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Navigation */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
        <Button
          onClick={handleReturn}
          variant="outlined"
          disabled={isSubmitting}
        >
          Back to Details
        </Button>

        <Button
          onClick={handleConfirmBooking}
          disabled={isSubmitting}
          variant="contained"
          size="large"
          sx={{ minWidth: 200 }}
        >
          {isSubmitting ? (
            <>
              <CircularProgress size={20} sx={{ mr: 1 }} />
              Confirming...
            </>
          ) : (
            "Confirm Reservation"
          )}
        </Button>
      </Box>
    </Box>
  );
}
