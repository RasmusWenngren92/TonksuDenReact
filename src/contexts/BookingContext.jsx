import { createContext, useReducer, useContext } from "react";
import dayjs from "dayjs";

const initialState = {
  // Navigation
  currentStep: 0,

  // User selections
  partySize: null,
  selectedDate: null,
  selectedTime: null,
  selectedTable: null,
  customerInfo: null,

  // API data
  availableDates: [],
  availableTimes: [],
  availableTables: [],

  // Loading states
  isLoadingDates: false,
  isLoadingTimes: false,
  isLoadingTables: false,

  // Error handling
  error: null,
};

export const ValidationRules = {
  date: {
    isPastDate: (date) => date.isBefore(dayjs(), "day"),
    isRestaurantClosed: (date) => date.day() === 0,
    isOutsideBookingWindow: (date) => {
      const threeMonthsAhead = dayjs().add(3, "month");
      return date.isAfter(threeMonthsAhead, "day");
    },
    isDateUnavailable: (date, availableDates) => {
      if (availableDates.length === 0) return false;
      return !availableDates.some((availableDate) =>
        availableDate.isSame(date, "day")
      );
    },
  },
  time: {
    isTimeUnavailable: (timeValue, availableTimes) => {
      const timeString = timeValue.format("HH:mm");
      return !availableTimes.includes(timeString);
    },

    isOutsideBusinessHours: (timeValue) => {
      const hour = timeValue.hour();
      const minute = timeValue.minute();

      if (hour < 10 || hour > 21) return true;
      if (hour === 21 && minute > 30) return true;

      return false;
    },
  },
  partySize: {
    isOverCapacity: (size) => size > 8,
    isUnderMinimun: (size) => size < 1,
  },
  customer: {
    isValidEmail: (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email?.trim());
    },
    isValidPhone: (phone) => {
      const backendRegex = /^(\+46[0-9]{8,9}|07[0-9]{8})$/;
      const cleanPhone = phone?.replace(/[\s\-\(\)]/g, "");
      return backendRegex.test(cleanPhone);
    },
    isValidName: (name) => {
      const trimmed = name?.trim();
      return trimmed && trimmed.length >= 2 && trimmed.length <= 50;
    },
    hasValidFullName: (name) => {
      const parts = name?.trim().split(/\s+/);
      return (
        parts && parts.length >= 2 && parts.every((part) => part.length >= 1)
      );
    },
  },
};

function validateBookingDate(date, state) {
  const { partySize, availableDates } = state;
  if (ValidationRules.date.isPastDate(date)) {
    return {
      isValid: false,
      error: "Cannot book in the past. Please select a future date.",
      errorType: "PAST_DATE",
      retryable: false,
    };
  }

  if (ValidationRules.date.isRestaurantClosed(date)) {
    return {
      isValid: false,
      error:
        "Restaurant closed on Sundays (定休日). Please select Monday-Saturday.",
      errorType: "RESTAURANT_CLOSED",
      retryable: false,
      suggestion: "Try selecting a weekday",
    };
  }
  if (ValidationRules.date.isOutsideBookingWindow(date)) {
    return {
      isValid: false,
      error: "Booking window: 2 months maximum. Please select an earlier date.",
      errorType: "BOOKING_WINDOW_EXCEEDED",
      retryable: false,
    };
  }

  if (ValidationRules.date.isDateUnavailable(date, availableDates)) {
    return {
      isValid: false,
      error: `No tables available for ${partySize} guests on ${date.toLocaleDateString()}.`,
      errorType: "DATE_UNAVAILABLE",
      retryable: true,
      suggestion: "Try a different date or call restaurant",
    };
  }
  return { isValid: true, error: null };
}
function validateCustomerInfo(customerInfo, state) {
  const { name, email, phone } = customerInfo;

  if (!ValidationRules.customer.isValidName(name)) {
    return {
      isValid: false,
      error: "Please enter your full name (first and last name).",
      errorType: "INVALID_NAME",
      field: "name",
    };
  }

  if (!ValidationRules.customer.hasValidFullName(name)) {
    return {
      isValid: false,
      error: "Please include both first and last name.",
      errorType: "INVALID_FULL_NAME",
      field: "name",
    };
  }

  if (!ValidationRules.customer.isValidEmail(email)) {
    return {
      isValid: false,
      error: "Please enter a valid email address.",
      errorType: "INVALID_EMAIL",
      field: "email",
    };
  }

  if (!ValidationRules.customer.isValidPhone(phone)) {
    return {
      isValid: false,
      error: "Please enter a valid Swedish phone number.",
      errorType: "INVALID_PHONENUMBER",
      field: "phone",
    };
  }

  return { isValid: true, error: null };
}

export function bookingReducer(state, action) {
  switch (action.type) {
    // Step 0: Party Size Selection
    case "SET_PARTY_SIZE":
      return {
        ...state,
        partySize: action.payload,
        error:
          action.payload > 8
            ? "Please call restaurant for parties over 8."
            : null,
      };

    case "START_DATE_SELECTION":
      return {
        ...state,
        currentStep: 1,
        isLoadingDates: true,
        error: null,
      };

    // Step 1: Date Selection
    case "DATES_LOADED":
      return {
        ...state,
        availableDates: action.payload.map((dateStr) => dayjs(dateStr)),
        isLoadingDates: false,
      };

    case "DATES_LOAD_FAILED":
      return {
        ...state,
        isLoadingDates: false,
        error: action.payload,
      };

    case "SET_SELECTED_DATE":
      const validation = validateBookingDate(action.payload, state);

      if (!validation.isValid) {
        return {
          ...state,
          error: validation.error,
          errorType: validation.errorType,
          errorSuggestion: validation.suggestion,
          canRetry: validation.retryable,
        };
      }

      return {
        ...state,
        selectedDate: action.payload,
        error: null,
        errorType: null,
        errorSuggestion: null,
      };

    case "START_TIME_SELECTION":
      return {
        ...state,
        currentStep: 2,
        isLoadingTimes: true,
        error: null,
      };

    // Step 2: Time Selection
    case "TIMES_LOADED":
      return {
        ...state,
        availableTimes: action.payload,
        isLoadingTimes: false,
      };
    case "TIMES_LOAD_FAILED":
      return {
        ...state,
        isLoadingTimes: false,
        error: action.payload,
      };

    case "SET_SELECTED_TIME":
      if (!state.availableTimes.includes(action.payload)) {
        return {
          ...state,
          error:
            "Sorry, that time is no longer available. Please select another.",
        };
      }
      return {
        ...state,
        selectedTime: action.payload,
      };

    case "START_TABLE_SELECTION":
      return {
        ...state,
        currentStep: 3,
        isLoadingTables: true,
        error: null,
      };
    // step 3: Table Selection
    case "TABLES_LOADED":
      return {
        ...state,
        availableTables: action.payload,
        isLoadingTables: false,
        selectedTable: null,
      };
    case "TABLES_LOAD_FAILED":
      return {
        ...state,
        isLoadingTables: false,
        error: action.payload,
      };

    case "SET_SELECTED_TABLE":
      return {
        ...state,
        selectedTable: action.payload,
        error: null,
      };
    case "START_CUSTOMER_INFO":
      return {
        ...state,
        currentStep: 4,
        isLoadingForm: true,
      };
    // Step 4: Customer Info
    case "SET_CUSTOMER_INFO":
      const customerValidation = validateCustomerInfo(action.payload, state);
      return {
        ...state,
        customerInfo: action.payload,
        error: customerValidation.isValid ? null : customerValidation.error,
        errorType: customerValidation.isValid
          ? null
          : customerValidation.errorType,
        errorField: customerValidation.isValid
          ? null
          : customerValidation.field,
      };
    // Step 5: Customer Confimraion
    case "START_BOOKING_CONFIRMATION":
      return {
        ...state,
        currentStep: 5,
        error: null,
        errorType: null,
      };
    // Step 6: Booking Submission
    case "START_BOOKING_SUBMISSION":
      return {
        ...state,
        currentStep: 5,
        isSubmittingBooking: true,
        error: null,
        errorType: null,
      };
    case "BOOKING_SUBMISSON_FAILED":
      return {
        ...state,
        isSubmittingBooking: false,
        error: action.payload,
        errorType: "BOOKING_SUBMISSION_ERROR",
      };
    case "BOOKING_SUBMISSION_SUCCESS":
      return {
        ...state,
        currentStep: 6,
        isSubmittingBooking: false,
        bookingConfirmation: action.payload,
        error: null,
      };

    case "RESET_BOOKING_STATE":
      return initialState;

    // Backward navigation
    case "RETURN_TO_PARTY_SIZE":
      return {
        ...state,
        currentStep: 0,
        selectedDate: null,
        selectedTime: null,
        selectedTable: null,
        availableDates: [],
        availableTimes: [],
        availableTables: [],
      };

    case "RETURN_TO_DATE_SELECTION":
      return {
        ...state,
        currentStep: 1,
        selectedTime: null,
        selectedTable: null,
        availableTimes: [],
        availableTables: [],
      };
    case "RETURN_TO_TIME_SELECTION":
      return {
        ...state,
        currentStep: 2,
        selectedTable: null,
        availableTables: [],
      };
    case "RETURN_TO_TABLE_SELECTION":
      return {
        ...state,
        currentStep: 3,
      };
    case "RETURN_TO_CUSTOMER_INFO":
      return {
        ...state,
        currentStep: 4,
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
        errorType: null,
        errorField: null,
      };
    default:
      return state;
  }
}

export const BookingContext = createContext();

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}
export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);
  return (
    <BookingContext.Provider value={{ state, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
}
