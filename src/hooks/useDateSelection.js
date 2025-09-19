// src/hooks/useDateSelection.js

import { useState, useEffect } from "react";

import { bookingService } from "../services/bookingService";

export function useDateSelection(bookingData) {
  // State

  const [availableDates, setAvailableDates] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState(null);

  const [selectedDate, setSelectedDate] = useState(bookingData.selectedDate);

  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Constants

  const today = new Date();

  const maxBookingDate = new Date(today);

  maxBookingDate.setMonth(today.getMonth() + 2);

  // Fetch available dates when party size changes

  useEffect(() => {
    if (bookingData.partySize) {
      fetchAvailableDates();
    }
  }, [bookingData.partySize]);

  // API calls

  const fetchAvailableDates = async () => {
    try {
      setIsLoading(true);

      setError(null);

      console.log(`Fetching dates for ${bookingData.partySize} guests...`);

      const dates = await bookingService.getAvailableDates(
        bookingData.partySize,

        60
      );

      // Client-side validation: filter out past dates

      const futureDates = dates.filter((date) => {
        const dateOnly = new Date(
          date.getFullYear(),

          date.getMonth(),

          date.getDate()
        );

        const todayOnly = new Date(
          today.getFullYear(),

          today.getMonth(),

          today.getDate()
        );

        return dateOnly >= todayOnly;
      });

      setAvailableDates(futureDates);

      // Clear selection if no longer available

      if (
        selectedDate &&
        !futureDates.some((date) => isSameDate(date, selectedDate))
      ) {
        setSelectedDate(null);
      }
    } catch (error) {
      console.error("Failed to fetch available dates:", error);

      setError(error.message);

      setAvailableDates([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Date utility functions

  const isSameDate = (date1, date2) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  const isDateAvailable = (date) => {
    return availableDates.some((availableDate) =>
      isSameDate(availableDate, date)
    );
  };

  const isDateInPast = (date) => {
    const dateOnly = new Date(
      date.getFullYear(),

      date.getMonth(),

      date.getDate()
    );

    const todayOnly = new Date(
      today.getFullYear(),

      today.getMonth(),

      today.getDate()
    );

    return dateOnly < todayOnly;
  };

  const isDateTooFarAhead = (date) => {
    return date > maxBookingDate;
  };

  // Calendar navigation

  const goToPrevMonth = () => {
    const prevMonth = new Date(currentMonth);

    prevMonth.setMonth(currentMonth.getMonth() - 1);

    if (
      prevMonth.getMonth() >= today.getMonth() &&
      prevMonth.getFullYear() >= today.getFullYear()
    ) {
      setCurrentMonth(prevMonth);
    }
  };

  const goToNextMonth = () => {
    const nextMonth = new Date(currentMonth);

    nextMonth.setMonth(currentMonth.getMonth() + 1);

    if (nextMonth <= maxBookingDate) {
      setCurrentMonth(nextMonth);
    }
  };

  // Calendar grid generation

  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();

    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);

    const startDate = new Date(firstDay);

    startDate.setDate(firstDay.getDate() - firstDay.getDay());

    const calendarDays = [];

    const currentDate = new Date(startDate);

    for (let i = 0; i < 42; i++) {
      calendarDays.push(new Date(currentDate));

      currentDate.setDate(currentDate.getDate() + 1);
    }

    return calendarDays;
  };

  // Date selection handler

  const handleDateSelect = (date) => {
    if (
      isDateInPast(date) ||
      isDateTooFarAhead(date) ||
      !isDateAvailable(date)
    ) {
      return;
    }

    setSelectedDate(date);

    setError(null);

    return date; // Return for parent component to update booking data
  };

  // Navigation state

  const canGoToPrevMonth =
    currentMonth.getMonth() !== today.getMonth() ||
    currentMonth.getFullYear() !== today.getFullYear();

  const canGoToNextMonth =
    currentMonth.getMonth() < maxBookingDate.getMonth() ||
    currentMonth.getFullYear() < maxBookingDate.getFullYear();

  // Return everything the component needs

  return {
    // State

    availableDates,

    isLoading,

    error,

    selectedDate,

    currentMonth,

    // Constants

    today,

    maxBookingDate,

    // Actions

    fetchAvailableDates,

    handleDateSelect,

    goToPrevMonth,

    goToNextMonth,

    // Utilities

    isSameDate,

    isDateAvailable,

    isDateInPast,

    isDateTooFarAhead,

    generateCalendarDays,

    // Navigation state

    canGoToPrevMonth,

    canGoToNextMonth,

    // Computed values

    calendarDays: generateCalendarDays(),

    monthName: currentMonth.toLocaleDateString("en-US", {
      month: "long",

      year: "numeric",
    }),
  };
}
