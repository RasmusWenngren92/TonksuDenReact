// src/context/ModalContext.jsx
import { createContext, useContext, useState } from "react";

// 1. Create the context
const ModalContext = createContext(null);

// 2. Custom hook with error handling
export function useModal() {
  const context = useContext(ModalContext);

  if (context === null) {
    throw new Error("useModal must be used within a ModalProvider");
  }

  return context;
}

// 3. Provider component - this is the "state owner"
export function ModalProvider({ children }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Actions - these encapsulate state changes
  const openBookingModal = () => {
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);

    // Handle URL cleanup if we came from /booking route
    if (window.location.pathname === "/booking") {
      window.history.pushState({}, "", "/");
    }
  };

  const openContactModal = () => {
    setIsContactOpen(true);
  };

  const closeContactModal = () => {
    setIsContactOpen(false);
  };

  const closeAllModals = () => {
    setIsBookingOpen(false);
    setIsContactOpen(false);
  };

  // The value object - this is what components get access to
  const value = {
    // State
    isBookingOpen,
    isContactOpen,

    // Actions
    openBookingModal,
    closeBookingModal,
    openContactModal,
    closeContactModal,
    closeAllModals,
  };

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}
