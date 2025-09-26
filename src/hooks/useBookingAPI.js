import { useEffect, useRef } from "react";
import { bookingService } from "../api/services/bookingService";
import { useBooking } from "../contexts/BookingContext";

export default function useBookingAPI() {
  const { state, dispatch } = useBooking();
  const fetchingDates = useRef(false);
  const fetchingTimes = useRef(false);
  const fetchingTables = useRef(false);

  useEffect(() => {
    if (state.isLoadingDates && state.partySize) {
      if (fetchingDates.current) {
        return;
      }

      fetchingDates.current = true;

      fetchAvailableDates().finally(() => {
        fetchingDates.current = false;
      });
    }
  }, [state.isLoadingDates, state.partySize]);

  useEffect(() => {
    if (state.isLoadingTimes && state.partySize && state.selectedDate) {
      if (fetchingTimes.current) {
        return;
      }

      fetchingTimes.current = true;

      fetchAvailableTimes().finally(() => {
        fetchingTimes.current = false;
      });
    }
  }, [state.isLoadingTimes, state.partySize, state.selectedDate]);
  useEffect(() => {
    if (
      state.isLoadingTables &&
      state.partySize &&
      state.selectedDate &&
      state.selectedTime
    ) {
      if (fetchingTables.current) {
        return;
      }

      fetchingTables.current = true;

      fetchAvailableTables().finally(() => {
        fetchingTables.current = false;
      });
    }
  }, [
    state.isLoadingTables,
    state.partySize,
    state.selectedDate,
    state.selectedTime,
  ]);

  const fetchAvailableDates = async () => {
    try {
      const dateStrings = await bookingService.getAvailableDates(
        state.partySize
      );
      dispatch({ type: "DATES_LOADED", payload: dateStrings });
    } catch (error) {
      dispatch({ type: "DATES_LOAD_FAILED", payload: error.message });
    }
  };

  const fetchAvailableTimes = async () => {
    try {
      const times = await bookingService.getAvailableTimeSlots(
        state.selectedDate,
        state.partySize
      );
      dispatch({ type: "TIMES_LOADED", payload: times });
    } catch (error) {
      dispatch({ type: "TIMES_LOAD_FAILED", payload: error.message });
    }
  };

  const fetchAvailableTables = async () => {
    try {
      const tables = await bookingService.getAvailableTables(
        state.selectedDate,
        state.selectedTime,
        state.partySize
      );

      dispatch({ type: "TABLES_LOADED", payload: tables });
    } catch (error) {
      dispatch({ type: "TABLES_LOAD_FAILED", payload: error.message });
    }
  };

  const retryDateLoading = () => {
    dispatch({ type: "START_DATE_SELECTION" });
  };

  const retryTimeLoading = () => {
    dispatch({ type: "START_TIME_SELECTION" });
  };

  return {
    retryDateLoading,
    retryTimeLoading,
  };
}
