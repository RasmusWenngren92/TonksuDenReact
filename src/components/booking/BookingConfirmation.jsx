// src/components/booking/BookingConfirmation.jsx

function BookingConfirmation({ bookingData, onClose }) {
  const formatBookingDetails = () => {
    const date = bookingData.selectedDate?.toLocaleDateString("en-US", {
      weekday: "long",

      year: "numeric",

      month: "long",

      day: "numeric",
    });

    return {
      date,

      time: bookingData.selectedTime,

      guests: bookingData.partySize,

      name: bookingData.customerInfo.name,

      email: bookingData.customerInfo.email,

      phone: bookingData.customerInfo.phone,
    };
  };

  const booking = formatBookingDetails();

  return (
    <div className="booking-confirmation-step">
      {/* Success Icon */}

      <div className="confirmation-icon">
        <div className="success-checkmark">âœ“</div>
      </div>

      {/* Success Message */}

      <h2 className="confirmation-title">Booking Confirmed!</h2>

      <p className="confirmation-message">
        Your table has been reserved. We'll send a confirmation email shortly.
      </p>

      {/* Booking Details Card */}

      <div className="confirmation-details-card">
        <h3>Reservation Details</h3>

        <div className="confirmation-details">
          <div className="detail-row">
            <span className="detail-label">Name:</span>

            <span className="detail-value">{booking.name}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Date:</span>

            <span className="detail-value">{booking.date}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Time:</span>

            <span className="detail-value">{booking.time}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Guests:</span>

            <span className="detail-value">
              {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Contact:</span>

            <span className="detail-value">{booking.email}</span>
          </div>
        </div>
      </div>

      {/* Important Information */}

      <div className="confirmation-info">
        <h4>Important Information</h4>

        <ul>
          <li>Please arrive on time - we hold tables for 15 minutes</li>

          <li>Your reservation is for 2 hours</li>

          <li>
            Need to cancel or modify? Call us at{" "}
            <a href="tel:+46123456789">+46 123 456 789</a>
          </li>

          <li>Confirmation email sent to {booking.email}</li>
        </ul>
      </div>

      {/* Action Buttons */}

      <div className="confirmation-actions">
        <button onClick={onClose} className="btn-primary btn-lg">
          Close
        </button>

        <button onClick={() => window.print()} className="btn-secondary">
          Print Confirmation
        </button>
      </div>
    </div>
  );
}

export default BookingConfirmation;
