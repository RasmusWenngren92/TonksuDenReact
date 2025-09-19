import { useState, useEffect } from "react";

import { bookingService } from "../api/services/bookingService";

export function useTimeSelection(bookingData) {
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState(null);

  const [selectedTime, setSelectedTime] = useState(bookingData.selectedTime);

  // Fetch available times when date or party size changes

  useEffect(() => {
    if (bookingData.selectedDate && bookingData.partySize) {
      fetchAvailableTimeSlots();
    }
  }, [bookingData.selectedDate, bookingData.partySize]);

  const fetchAvailableTimeSlots = async () => {
    try {
      setIsLoading(true);

      setError(null);

      console.log(
        `Fetching time slots for ${bookingData.partySize} guests on ${bookingData.selectedDate}...`
      );

      const timeSlots = await bookingService.getAvailableTimeSlots(
        bookingData.selectedDate,

        bookingData.partySize
      );

      // Apply business rule: filter out times less than 1 hour from now

      const validTimeSlots = filterAdvanceBookingTimes(
        timeSlots,

        bookingData.selectedDate
      );

      setAvailableTimeSlots(validTimeSlots);

      // Clear selection if no longer available

      if (selectedTime && !validTimeSlots.includes(selectedTime)) {
        setSelectedTime(null);
      }
    } catch (error) {
      console.error("Failed to fetch available time slots:", error);

      setError(error.message);

      setAvailableTimeSlots([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Business rule: Must book at least 1 hour in advance

  const filterAdvanceBookingTimes = (timeSlots, selectedDate) => {
    const now = new Date();

    const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000); // Add 1 hour

    return timeSlots.filter((timeSlot) => {
      const slotDateTime = combineDateTime(selectedDate, timeSlot);

      return slotDateTime >= oneHourFromNow;
    });
  };

  // Helper: Combine date and time string into Date object

  const combineDateTime = (date, timeString) => {
    const [hours, minutes] = timeString.split(":").map(Number);

    const combined = new Date(date);

    combined.setHours(hours, minutes, 0, 0);

    return combined;
  };

  // Time slot utilities - Updated for 24-hour format

  const formatTimeForDisplay = (timeString) => {
    // Keep 24-hour format: "14:00" stays "14:00"

    return timeString;
  };

  const isTimeSlotSelected = (timeSlot) => {
    return selectedTime === timeSlot;
  };

  const isTimeSlotValid = (timeSlot, selectedDate) => {
    const now = new Date();

    const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000);

    const slotDateTime = combineDateTime(selectedDate, timeSlot);

    return slotDateTime >= oneHourFromNow;
  };

  // Group time slots by service period (updated for 24-hour)

  const groupTimeSlotsByPeriod = (timeSlots) => {
    const lunch = [];

    const dinner = [];

    timeSlots.forEach((timeSlot) => {
      const [hours] = timeSlot.split(":");

      const hour = parseInt(hours);

      if (hour < 17) {
        lunch.push(timeSlot);
      } else {
        dinner.push(timeSlot);
      }
    });

    const periods = {};

    if (lunch.length > 0) periods["Lunch Service (11:00 - 16:30)"] = lunch;

    if (dinner.length > 0) periods["Dinner Service (17:00 - 21:30)"] = dinner;

    return periods;
  };

  // Time selection handler with validation

  const handleTimeSelect = (timeSlot) => {
    if (!isTimeSlotValid(timeSlot, bookingData.selectedDate)) {
      setError(
        "This time slot is too soon. Please select a time at least 1 hour from now."
      );

      return null;
    }

    setSelectedTime(timeSlot);

    setError(null);

    return timeSlot;
  };

  // Generate time slots with metadata

  const timeSlotOptions = availableTimeSlots.map((timeSlot) => ({
    value: timeSlot,

    display: formatTimeForDisplay(timeSlot),

    isSelected: isTimeSlotSelected(timeSlot),

    isValid: isTimeSlotValid(timeSlot, bookingData.selectedDate),
  }));

  // Helper to get next available time slot

  const getEarliestAvailableTime = () => {
    if (availableTimeSlots.length === 0) return null;

    return availableTimeSlots[0]; // API should return sorted time slots
  };

  return {
    // State

    availableTimeSlots,

    isLoading,

    error,

    selectedTime,

    // Actions

    fetchAvailableTimeSlots,

    handleTimeSelect,

    // Utilities

    formatTimeForDisplay,

    isTimeSlotSelected,

    isTimeSlotValid,

    groupTimeSlotsByPeriod,

    combineDateTime,

    // Computed values

    timeSlotOptions,

    groupedTimeSlots: groupTimeSlotsByPeriod(availableTimeSlots),

    hasTimeSlots: availableTimeSlots.length > 0,

    earliestAvailableTime: getEarliestAvailableTime(),
  };
}
