import { useEffect, useRef } from "react";
import { Box, Typography, Button, Paper, Divider } from "@mui/material";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { useBooking } from "../../contexts/BookingContext";

export default function StepSuccess({ onClose }) {
  const { state } = useBooking();
  const successRef = useRef(null);

  useEffect(() => {
    if (successRef.current) {
      successRef.current.focus();
    }
  }, []);

  const bookingData = {
    date: state.selectedDate?.format("dddd, D MMMM YYYY"),
    time: state.selectedTime,
    guests: state.partySize,
    name: state.customerInfo?.name,
    email: state.customerInfo?.email,
    phone: state.customerInfo?.phone,
  };

  return (
    <Box
      ref={successRef}
      tabIndex={-1}
      role="region"
      aria-live="polite"
      aria-label="Booking confirmation"
      sx={{
        mt: 3,
        "&::before": {
          content: '""',
          display: "block",
          width: "60px",
          height: "2px",
          margin: "0 auto 2rem auto",
          borderRadius: "1px",
          background:
            "linear-gradient(90deg, var(--step-primary), var(--step-primary-light))",
        },
      }}
    >
      {/* Success Header */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <FaCheckCircle
          style={{
            fontSize: 80,
            color: "var(--color-success)",
            marginBottom: 16,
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
          予約完了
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
          Booking Confirmed
        </Typography>

        <Typography variant="h6" color="text.secondary">
          Thank you! Your reservation is confirmed. A confirmation email will be
          sent to you.
        </Typography>
      </Box>

      {/* Essential Booking Summary */}
      <Box
        sx={{
          background: "var(--step-glass-surface)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius-lg)",
          mb: 3,
          p: 3,
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          sx={{ fontFamily: "var(--font-japanese)" }}
        >
          Your Reservation at Tonksu Den
        </Typography>

        {/* Date & Time */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <FaCalendarAlt
            style={{
              marginRight: 16,
              color: "var(--color-primary)",
            }}
          />
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              {bookingData.date}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
              <FaClock
                style={{
                  marginRight: 8,
                  fontSize: 16,
                  color: "var(--color-text-secondary)",
                }}
              />
              <Typography variant="body2" color="text.secondary">
                {bookingData.time}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Party Size */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <FaUser
            style={{
              marginRight: 16,
              color: "var(--color-primary)",
            }}
          />
          <Typography variant="subtitle1" fontWeight={600}>
            Party of {bookingData.guests}{" "}
            {bookingData.guests === 1 ? "guest" : "guests"}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Contact Information */}
        <Typography
          variant="subtitle1"
          fontWeight={600}
          gutterBottom
          sx={{
            mt: 2,
            fontFamily: "var(--font-japanese)",
          }}
        >
          Contact Information
        </Typography>

        <Box sx={{ display: "grid", gap: 1.5, ml: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FaUser
              style={{
                marginRight: 12,
                color: "var(--color-text-secondary)",
                fontSize: 16,
              }}
            />
            <Typography variant="body2">{bookingData.name}</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FaEnvelope
              style={{
                marginRight: 12,
                color: "var(--color-text-secondary)",
                fontSize: 16,
              }}
            />
            <Typography variant="body2">{bookingData.email}</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FaPhone
              style={{
                marginRight: 12,
                color: "var(--color-text-secondary)",
                fontSize: 16,
              }}
            />
            <Typography variant="body2">{bookingData.phone}</Typography>
          </Box>
        </Box>
      </Box>

      {/* Next Actions */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button
          onClick={() => {
            onClose();
          }}
          variant="contained"
          size="large"
          sx={{ minWidth: 200 }}
        >
          Close
        </Button>
      </Box>
    </Box>
  );
}
