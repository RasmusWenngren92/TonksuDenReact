import { useCallback, useEffect } from "react";
import { useBookingContext } from "../contexts/BookingContext";
import { bookingService } from "../api/services/bookingService";

export function useBooking() {
  const { state, dispatch } = useBookingContext();
  useEffect(() => {
    if (state.numberOfGuests && state.numberOfGuests > 0) {
      fetchAvailableDatesForGuests(state.numberOfGuests);
    }
  }, [state.numberOfGuests]);

  const fetchAvailableDatesForGuests = useCallback(
    async (guests) => {
      dispatch({
        type: "SET_LOADING",
        payload: { type: "dates", isLoading: true },
      });
      dispatch({ type: "CLEAR_STEP_ERROR", payload: 1 });

      try {
        const availableDates = await bookingService.getAvailableDates(guests);
        dispatch({ type: "SET_AVAILABLE_DATES", payload: availableDates });
      } catch (error) {
        dispatch({
          type: "SET_STEP_ERROR",
          payload: {
            step: 1,
            message: `Unable to load available dates for ${guests} guests. ${error.message}`,
            operation: "LOAD_DATES",
            type: "dates",
          },
        });
      }
    },
    [dispatch]
  );

  const retryOperation = useCallback(
    async (step) => {
      const error = state.stepErrors[step];
      if (!error) return;

      // Clear the error first
      dispatch({ type: "CLEAR_STEP_ERROR", payload: step });

      // Determine what to retry based on operation type
      switch (error.operation) {
        case "LOAD_DATES":
          if (state.numberOfGuests) {
            await updateNumberOfGuests(state.numberOfGuests);
          }
          break;

        case "LOAD_TIMESLOTS":
          if (state.selectedDate && state.numberOfGuests) {
            await updateSelectedDate(state.selectedDate);
          }
          break;

        case "LOAD_TABLES":
          if (
            state.selectedDate &&
            state.selectedTime &&
            state.numberOfGuests
          ) {
            await updateSelectedTime(state.selectedTime);
          }
          break;

        case "CREATE_BOOKING":
          if (state.customerInfo && state.selectedDate) {
            await createBooking();
          }
          break;

        default:
          console.warn(`Unknown retry operation: ${error.operation}`);
      }
    },
    [
      state.stepErrors,
      state.numberOfGuests,
      state.selectedDate,
      state.selectedTime,
      state.customerInfo,
    ]
  );

  const updateNumberOfGuests = useCallback(
    async (guests) => {
      dispatch({ type: "UPDATE_GUESTS", payload: guests });
      dispatch({
        type: "SET_LOADING",
        payload: { type: "dates", isLoading: true },
      });

      try {
        const availableDates = await bookingService.getAvailableDates(guests);
        dispatch({ type: "SET_AVAILABLE_DATES", payload: availableDates });
      } catch (error) {
        dispatch({ type: "REVERT_GUESTS", payload: previousGuests });

        dispatch({
          type: "SET_STEP_ERROR",
          payload: {
            step: 0,
            message: error.message,
            operation: "LOAD_DATES",
            type: "dates",
          },
        });
      }
    },
    [state.numberOfGuests, dispatch]
  );
  const updateSelectedDate = useCallback(
    async (date) => {
      const previousDate = state.selectedDate;

      dispatch({ type: "UPDATE_DATE", payload: date });
      dispatch({
        type: "SET_LOADING",
        payload: { type: "timeSlots", isLoading: true },
      });

      try {
        const timeSlots = await bookingService.getAvailableTimeSlots(
          date,
          state.numberOfGuests
        );
        dispatch({ type: "SET_AVAILABLE_TIMESLOTS", payload: timeSlots });
      } catch (error) {
        dispatch({ type: "REVERT_DATE", payload: previousDate });
        dispatch({
          type: "SET_STEP_ERROR",
          payload: {
            step: 1,
            message: error.message,
            operation: "LOAD_TIMESLOTS",
            type: "timeSlots",
          },
        });
      }
    },
    [state.selectedDate, state.numberOfGuests, dispatch]
  );

  const updateSelectedTime = useCallback(
    async (time) => {
      const previousTime = state.selectedTime;

      dispatch({ type: "UPDATE_TIME", payload: time });
      dispatch({
        type: "SET_LOADING",
        payload: { type: "tables", isLoading: true },
      });

      try {
        const tables = await bookingService.getAvailableTables(
          state.selectedDate,
          time,
          state.numberOfGuests
        );
        dispatch({ type: "SET_AVAILABLE_TABLES", payload: tables });
      } catch (error) {
        dispatch({ type: "REVERT_TIME", payload: previousTime });
        dispatch({
          type: "SET_STEP_ERROR",
          payload: {
            step: 2,
            message: error.message,
            operation: "LOAD_TABLES",
            type: "tables",
          },
        });
      }
    },
    [state.selectedTime, state.selectedDate, state.numberOfGuests, dispatch]
  );

  // Navigation helpers
  const nextStep = useCallback(() => {
    dispatch({ type: "NEXT_STEP" });
  }, [dispatch]);

  const prevStep = useCallback(() => {
    dispatch({ type: "PREV_STEP" });
  }, [dispatch]);

  const clearStepError = useCallback(
    (step) => {
      dispatch({ type: "CLEAR_STEP_ERROR", payload: step });
    },
    [dispatch]
  );

  return {
    // State (destructured for easy access)
    currentStep: state.currentStep,
    totalSteps: state.totalSteps,
    numberOfGuests: state.numberOfGuests,
    selectedDate: state.selectedDate,
    selectedTime: state.selectedTime,
    selectedTable: state.selectedTable,
    customerInfo: state.customerInfo,

    // Available options
    availableDates: state.availableDates,
    availableTimeSlots: state.availableTimeSlots,
    availableTables: state.availableTables,

    // UI state
    loadingStates: state.loadingStates,
    stepErrors: state.stepErrors,

    // API operations
    updateNumberOfGuests,
    updateSelectedDate,
    updateSelectedTime,
    fetchAvailableDatesForGuests,

    retryOperation,

    // Navigation
    nextStep,
    prevStep,
    clearStepError,
  };
}
