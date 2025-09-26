import { useEffect, useState, useRef } from "react";
import { bookingService } from "../api/services/bookingService";
import { useBooking } from "../contexts/BookingContext";

export default function useBookingSubmission() {
  const { state, dispatch } = useBooking();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);
  const [bookingResult, setBookingResult] = useState(null);

  const submissionInProgress = useRef(false);

  useEffect(() => {
    if (
      state.isSubmittingBooking &&
      !isSubmitting &&
      !submissionInProgress.current
    ) {
      submissionInProgress.current = true;
      submitCompleteBooking();
    }
  }, [state.isSubmittingBooking, isSubmitting]);

  const prepareBookingData = () => {
    try {
      const bookingDate = state.selectedDate;
      const timeString = state.selectedTime;
      const [hours, minutes] = timeString.split(":");
      const startDateTime = bookingDate
        .hour(parseInt(hours))
        .minute(parseInt(minutes))
        .second(0)
        .toISOString();
      return {
        customerInfo: state.customerInfo,
        startDateTime: startDateTime,
        partySize: state.partySize,
        selectedTable: state.selectedTable,
      };
    } catch (error) {
      throw new Error("Invalid booking data preparation: " + error.message);
    }
  };

  const submitCompleteBooking = async () => {
    try {
      setIsSubmitting(true);
      setSubmissionError(null);

      const bookingData = prepareBookingData();

      const result = await bookingService.submitCompleteBooking(bookingData);

      if (result.success) {
        setBookingResult(result);
        dispatch({
          type: "BOOKING_SUBMISSION_SUCCESS",
          payload: result,
        });
      } else {
        console.error("Booking submission failed:", result.error);
        setSubmissionError(result.error);
        dispatch({
          type: "BOOKING_SUBMISSION_FAILED",
          payload: result.error,
        });
      }
    } catch (error) {
      console.error("Booking submission error:", error);
      const errorMessage =
        error.message ||
        "An unexpected error occurred during booking submission.";
      setSubmissionError(errorMessage);
      dispatch({
        type: "BOOKING_SUBMISSION_FAILED",
        payload: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
      submissionInProgress.current = false;
    }
  };

  const triggerSubmission = () => {
    if (isSubmitting || submissionInProgress.current) {
      return;
    }

    if (
      !state.customerInfo ||
      !state.selectedDate ||
      !state.selectedTime ||
      !state.partySize
    ) {
      setSubmissionError(
        "Missing required booking information. Please go back and complete all steps."
      );
      return;
    }

    dispatch({ type: "START_BOOKING_SUBMISSION" });
  };

  const retrySubmission = () => {
    setSubmissionError(null);
    setBookingResult(null);
    submissionInProgress.current = false;
    triggerSubmission();
  };

  const clearSubmissionError = () => {
    setSubmissionError(null);
  };

  return {
    isSubmitting,
    submissionError,
    bookingResult,
    isSuccess: bookingResult?.success || false,

    triggerSubmission,
    retrySubmission,
    clearSubmissionError,

    formatBookingDateTime: () => {
      if (!state.selectedDate || !state.selectedTime) return "";
      return `${state.selectedDate.format("YYYY-MM-DD")} ${state.selectedTime}`;
    },
  };
}
