// contexts/BookingContext.jsx
import { createContext, useContext, useReducer } from "react";

const BookingContext = createContext();

const initialBookingState = {
  currentStep: 0,
  totalSteps: 6,
  numberOfGuests: null,
  selectedDate: null,
  selectedTime: null,
  selectedTable: null,
  customerInfo: { name: "", email: "", phone: "" },

  // Available options from API
  availableDates: [],
  availableTimeSlots: [],
  availableTables: [],

  // Loading states (step-specific is better UX)
  loadingStates: {
    dates: false,
    timeSlots: false,
    tables: false,
  },

  stepErrors: {},
};

function bookingReducer(state, action) {
  switch (action.type) {
    case "UPDATE_GUESTS":
      return {
        ...state,
        numberOfGuests: action.payload,
        selectedDate: null,
        selectedTime: null,
        selectedTable: null,
        availableDates: [],
        availableTimeSlots: [],
        availableTables: [],
      };

    case "SET_LOADING":
      return {
        ...state,
        loadingStates: {
          ...state.loadingStates,
          [action.payload.type]: action.payload.isLoading,
        },
      };

    case "SET_AVAILABLE_DATES":
      return {
        ...state,
        availableDates: action.payload,
        loadingStates: { ...state.loadingStates, dates: false },
      };

    case "SET_STEP_ERROR":
      return {
        ...state,
        stepErrors: {
          ...state.stepErrors,
          [action.payload.step]: {
            message: action.payload.message,
            operation: action.payload.operation,
            step: action.payload.step,
          },
        },
        loadingStates: { ...state.loadingStates, [action.payload.type]: false },
      };

    case "REVERT_GUESTS":
      return {
        ...state,
        numberOfGuests: action.payload,
        loadingStates: { ...state.loadingStates, dates: false },
      };
    case "REVERT_DATE":
      return {
        ...state,
        selectedDate: action.payload,
        loadingStates: { ...state.loadingStates, timeSlots: false },
      };

    case "NEXT_STEP":
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, state.totalSteps - 1),
      };

    case "PREV_STEP":
      return {
        ...state,
        currentStep: Math.max(state.currentStep - 1, 0),
      };

    case "CLEAR_STEP_ERROR":
      return {
        ...state,
        stepErrors: {
          ...state.stepErrors,
          [action.payload]: null,
        },
      };

    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialBookingState);

  return (
    <BookingContext.Provider value={{ state, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingContext() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookingContext must be used within BookingProvider");
  }
  return context;
}
