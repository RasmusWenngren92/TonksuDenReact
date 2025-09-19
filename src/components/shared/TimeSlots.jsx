// src/components/shared/TimeSlots.jsx

function TimeSlots({
  groupedTimeSlots,

  onTimeSelect,

  formatTimeForDisplay,

  isTimeSlotSelected,

  selectedDate,
}) {
  // Helper to determine if it's same day booking (show advance notice)

  const isSameDayBooking = () => {
    const today = new Date();

    return (
      selectedDate &&
      selectedDate.getDate() === today.getDate() &&
      selectedDate.getMonth() === today.getMonth() &&
      selectedDate.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="time-slots-container">
      {/* Same-day booking notice */}

      {isSameDayBooking() && (
        <div className="advance-booking-notice">
          <p>â° Same-day booking: Times must be at least 1 hour from now</p>
        </div>
      )}

      {Object.entries(groupedTimeSlots).map(([periodName, timeSlots]) => (
        <div key={periodName} className="time-period-group">
          <h3 className="time-period-title">{periodName}</h3>

          <div className="time-slots-grid">
            {timeSlots.map((timeSlot) => {
              const isSelected = isTimeSlotSelected(timeSlot);

              const displayTime = formatTimeForDisplay(timeSlot);

              return (
                <button
                  key={timeSlot}
                  onClick={() => onTimeSelect(timeSlot)}
                  className={`time-slot-btn ${isSelected ? "selected" : ""}`}
                  aria-pressed={isSelected}
                  aria-label={`${displayTime}, ${periodName.toLowerCase()}`}
                >
                  <span className="time-display">{displayTime}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {Object.keys(groupedTimeSlots).length === 0 && (
        <div className="no-times-available">
          <p>No time slots available for the selected date.</p>

          <p>Please try a different date or time.</p>
        </div>
      )}
    </div>
  );
}

export default TimeSlots;
