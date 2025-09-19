import { useTimeSelection } from "../../hooks/useTimeSelection";

import TimeSlots from "../shared/TimeSlots";

function TimeSelection({ bookingData, updateBookingData }) {
  const timeSelection = useTimeSelection(bookingData);

  const handleTimeClick = (timeSlot) => {
    const selectedTime = timeSelection.handleTimeSelect(timeSlot);

    if (selectedTime) {
      updateBookingData("selectedTime", selectedTime);
    }
  };

  // Helper to format the selected date for display

  const formatSelectedDate = () => {
    if (!bookingData.selectedDate) return "";

    return bookingData.selectedDate.toLocaleDateString("en-US", {
      weekday: "long",

      year: "numeric",

      month: "long",

      day: "numeric",
    });
  };

  return (
    <div className="time-selection-step">
      {/* Booking-specific content */}

      <p className="step-description">
        Choose your preferred time for {formatSelectedDate()}
      </p>

      <div className="booking-context">
        <div className="booking-details">
          <span className="detail-item">
            <strong>{bookingData.partySize}</strong>{" "}
            {bookingData.partySize === 1 ? "guest" : "guests"}
          </span>

          <span className="detail-separator">â€¢</span>

          <span className="detail-item">
            <strong>{formatSelectedDate()}</strong>
          </span>
        </div>
      </div>

      {/* Loading State */}

      {timeSelection.isLoading && (
        <div className="loading-state">
          <div className="loading-spinner"></div>

          <p>Finding available times...</p>
        </div>
      )}

      {/* Error State */}

      {timeSelection.error && (
        <div className="error-state">
          <div className="error-message" role="alert">
            <p>{timeSelection.error}</p>

            <button
              onClick={timeSelection.fetchAvailableTimeSlots}
              className="btn-secondary btn-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Pure TimeSlots Component */}

      {!timeSelection.isLoading &&
        !timeSelection.error &&
        timeSelection.hasTimeSlots && (
          <>
            <TimeSlots
              groupedTimeSlots={timeSelection.groupedTimeSlots}
              onTimeSelect={handleTimeClick}
              formatTimeForDisplay={timeSelection.formatTimeForDisplay}
              isTimeSlotSelected={timeSelection.isTimeSlotSelected}
            />

            {/* Booking-specific notice */}

            <div className="time-selection-notice">
              <p>
                <strong>Reservation Duration:</strong> 2 hours
              </p>

              <p>
                Need more time? <a href="tel:+46123456789">Call us</a> for
                extended bookings
              </p>
            </div>
          </>
        )}

      {/* No Times Available */}

      {!timeSelection.isLoading &&
        !timeSelection.error &&
        !timeSelection.hasTimeSlots && (
          <div className="no-times-state">
            <p>No available times for {formatSelectedDate()}</p>

            <p>Please select a different date or contact us directly</p>

            <a href="tel:+46123456789" className="btn-secondary">
              Call Restaurant
            </a>
          </div>
        )}

      {/* Selection Summary */}

      {timeSelection.selectedTime && (
        <div className="selection-summary">
          <p>
            Selected time:{" "}
            <strong>
              {timeSelection.formatTimeForDisplay(timeSelection.selectedTime)}
            </strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default TimeSelection;
