import { useReducer } from "react";

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialBookingState);

  const updateNumberOfGuests = (guests) => {
    dispatch({
      type: "UPDATE_GUESTS",
      payload: guests,
    });
  };
  const updateDate = (date) => {
    dispatch({
      type: "UPDATE_DATE",
      payload: date,
    });
  };
  const updateTime = (time) => {
    dispatch({
      type: "UPDATE_TIME",
      payload: time,
    });
  };
  const updateTable = (table) => {
    dispatch({
      type: "UPDATE_TABLE",
      payload: table,
    });
  };

  const contextValue = {
    ...state,

    updateNumberOfGuests,
    updateDate,
    updateTable,
    updateTime,
  };

  return (
    <BookingContext.Provider value={contextValue}>
      {children}
    </BookingContext.Provider>
  );
}
