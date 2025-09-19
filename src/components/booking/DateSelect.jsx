// components/booking/DateSelection.jsx
import { ThemeProvider } from "@mui/material/styles";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { Tooltip } from "@mui/material";
import { useBookingAPI } from "../../hooks/useBookingAPI";
import { japaneseTheme } from "../../theme/muiTheme";
import ErrorBanner from "../shared/ErrorBanner";
import dayjs from "dayjs";
import "./DateSelection.css";

function DateSelection() {
  const {
    numberOfGuests,
    selectedDate,
    availableDates,
    loadingStates,
    stepErrors,
    updateSelectedDate,
    retryOperation,
    clearStepError,
  } = useBookingAPI();

  const availableDateStrings = new Set(
    availableDates.map((date) => dayjs(date).format("YYYY-MM-DD"))
  );

  const getDateValidation = (date) => {
    const dayOfWeek = date.day();
    const dateString = date.format("YYYY-MM-DD");

    if (dayOfWeek === 0) {
      return {
        disabled: true,
        reason: "Restaurant closed on Sundays (定休日)",
      };
    }

    if (date.isBefore(dayjs(), "day")) {
      return { disabled: true, reason: "Cannot book in the past" };
    }

    if (date.isAfter(dayjs().add(2, "month"))) {
      return { disabled: true, reason: "Booking window: 2 months maximum" };
    }

    if (availableDates.length > 0 && !availableDateStrings.has(dateString)) {
      return {
        disabled: true,
        reason: `No tables available for ${numberOfGuests} guests`,
      };
    }

    return { disabled: false, reason: "Available for booking" };
  };

  const shouldDisableDate = (date) => {
    return getDateValidation(date).disabled;
  };

  const CustomDay = (props) => {
    const { day, outsideCurrentMonth, ...other } = props;
    const validation = getDateValidation(day);

    if (validation.reason && !outsideCurrentMonth) {
      return (
        <Tooltip title={validation.reason} placement="top" arrow>
          <span>
            <div {...other} />
          </span>
        </Tooltip>
      );
    }

    return <div {...other} />;
  };

  const handleDateChange = (newDate) => {
    if (newDate && !shouldDisableDate(newDate)) {
      updateSelectedDate(newDate.toDate());
    }
  };

  return (
    <ThemeProvider theme={japaneseTheme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div className="date-selection-step">
          {/* Loading overlay */}
          {loadingStates.timeSlots && (
            <div className="loading-overlay">
              <div className="spinner-container">
                <div className="spinner"></div>
                <p>
                  Loading available times for{" "}
                  {dayjs(selectedDate).format("MMM DD, YYYY")}...
                </p>
              </div>
            </div>
          )}

          {/* Error banner */}
          <ErrorBanner
            step={1}
            error={stepErrors[1]}
            onRetry={retryOperation}
            onDismiss={clearStepError}
            isRetrying={loadingStates.dates || loadingStates.timeSlots}
          />

          <div className="step-header">
            <h2 className="japanese-title">日付を選択 | Select Your Date</h2>
            <p className="step-description">
              Choose your preferred date for {numberOfGuests}{" "}
              {numberOfGuests === 1 ? "guest" : "guests"}
            </p>

            {availableDates.length > 0 && (
              <div className="availability-summary">
                <span className="availability-count">
                  {availableDates.length}
                </span>{" "}
                dates available for your party
              </div>
            )}
          </div>

          <div className="calendar-container">
            <DateCalendar
              value={selectedDate ? dayjs(selectedDate) : null}
              onChange={handleDateChange}
              shouldDisableDate={shouldDisableDate}
              disabled={loadingStates.dates}
              minDate={dayjs()}
              maxDate={dayjs().add(2, "month")}
              slots={{
                day: CustomDay,
              }}
            />
          </div>

          {selectedDate && (
            <div className="selection-summary">
              <p>
                Selected:{" "}
                <strong>
                  {dayjs(selectedDate).format("dddd, MMMM DD, YYYY")}
                </strong>
              </p>
            </div>
          )}

          <div className="restaurant-hours-info">
            <h4>Operating Hours</h4>
            <div className="hours-grid">
              <div className="hour-item">
                <span className="day">Monday - Saturday:</span>
                <span className="time">10:00 - 22:00</span>
              </div>
              <div className="hour-item">
                <span className="day">Sunday:</span>
                <span className="time closed">Closed (定休日)</span>
              </div>
              <div className="hour-item">
                <span className="day">Last order:</span>
                <span className="time">21:30</span>
              </div>
            </div>
          </div>
        </div>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default DateSelection;
