import { Box, Typography, TextField, Alert, Paper } from "@mui/material";
import { useBooking } from "../../contexts/BookingContext";

import Navigation from "../shared/Navigation";

export default function StepCustomer() {
  const { state, dispatch } = useBooking();

  const handleReturn = () => {
    dispatch({ type: "RETURN_TO_TABLE_SELECTION" });
  };

  const handleContinue = () => {
    dispatch({ type: "START_BOOKING_CONFIRMATION" });
  };

  const formatBookingDetails = () => {
    const date = state.selectedDate?.format("dddd, D MMMM YYYY");
    const tableInfo = state.selectedTable
      ? `Table ${state.selectedTable.tableNumber}`
      : "No table selected";
    return `${date} • ${state.selectedTime} • ${tableInfo} • Party of ${state.partySize}`;
  };

  const handleFieldChange = (field, value) => {
    const currentInfo = state.customerInfo || {
      name: "",
      email: "",
      phone: "",
    };
    const updatedCustomerInfo = {
      ...currentInfo,
      [field]: value,
    };
    dispatch({
      type: "SET_CUSTOMER_INFO",
      payload: updatedCustomerInfo,
    });
  };

  const getFieldError = (field) => {
    if (!state.error || !state.errorField) return "";
    return state.errorField === field ? state.error : "";
  };

  const isFormValid = () => {
    const { name, email, phone } = state.customerInfo || {};
    return name && email && phone && !state.error;
  };

  const customerInfo = state.customerInfo || { name: "", email: "", phone: "" };

  return (
    <Box className="step-customer" sx={{ mt: 3 }}>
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
        お客様情報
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
        Customer Details
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {formatBookingDetails()}
      </Typography>

      {/* Global error banner for non-field-specific errors */}
      {state.error && !state.errorField && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {state.error}
        </Alert>
      )}

      {/* Customer Information Form */}
      <Box
        sx={{
          background: "var(--step-glass-surface)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius-lg)",
          p: 3,
          mb: 3,
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          sx={{
            fontFamily: "var(--font-japanese)",
          }}
        >
          Contact Information
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Please provide your contact details to complete the reservation
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Full Name Field */}
          <TextField
            label="Full Name"
            placeholder="First Last"
            value={customerInfo.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            error={Boolean(getFieldError("name"))}
            helperText={
              getFieldError("name") || "Enter your first and last name"
            }
            required
            fullWidth
            variant="outlined"
          />

          {/* Email Field */}
          <TextField
            label="Email Address"
            type="email"
            placeholder="your.email@example.com"
            value={customerInfo.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            error={Boolean(getFieldError("email"))}
            helperText={
              getFieldError("email") || "We'll send confirmation details here"
            }
            required
            fullWidth
            variant="outlined"
          />

          {/* Phone Field */}
          <TextField
            label="Phone Number"
            type="tel"
            placeholder="+46 123 456 789"
            value={customerInfo.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            error={Boolean(getFieldError("phone"))}
            helperText={
              getFieldError("phone") || "Swedish phone number required"
            }
            required
            fullWidth
            variant="outlined"
          />
        </Box>
      </Box>

      {/* Privacy Notice using shared InfoBox */}
      <Box
        sx={{
          background: "var(--step-glass-surface)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius-lg)",
          p: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="subtitle2"
          gutterBottom
          sx={{
            fontWeight: 600,
            fontFamily: "var(--font-japanese)",
            color: "var(--step-primary)",
          }}
        >
          Privacy Notice
        </Typography>
        <Typography variant="body2">
          Your information is used only for this reservation and will be handled
          according to our privacy policy. Existing customers will be recognized
          by email address.
        </Typography>
      </Box>

      {/* Navigation */}
      <Navigation
        currentStep={state.currentStep}
        onBack={handleReturn}
        onContinue={handleContinue}
        canContinue={!!isFormValid()}
        backLabel="Back"
        continueLabel="Continue To Confirmation"
      />
    </Box>
  );
}
