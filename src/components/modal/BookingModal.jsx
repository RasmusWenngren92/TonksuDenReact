import { useEffect, useRef } from "react";

import { createPortal } from "react-dom";

import { FocusTrap } from "focus-trap-react";

import BookingFlow from "../booking/BookingFlow";

function BookingModal({ isOpen, onClose }) {
  const modalRef = useRef(null);

  const previouseActiveElement = useRef(null);

  // useEffect(() => {
  //   if (isOpen) {
  //     previouseActiveElement.current = document.activeElement;

  //     document.body.style.overflow = "hidden";

  //     const announcement = document.createElement("div");

  //     announcement.setAttribute("aria-live", "polite");

  //     announcement.setAttribute("aria-atomic", "true");

  //     announcement.textContent = "Booking dialog opened";

  //     document.body.appendChild(announcement);

  //     setTimeout(() => {
  //       document.removeChild(announcement);
  //     }, 1000);
  //   }

  //   return () => {
  //     document.body.style.overflow = "auto";

  //     if (previouseActiveElement.current) {
  //       previouseActiveElement.current.focus();
  //     }
  //   };
  // }, [isOpen]);

  // useEffect(() => {
  //   const handleEscape = (event) => {
  //     if (event.key == "Escape" && isOpen) {
  //       onClose();
  //     }
  //   };

  //   document.addEventListener("keydown", handleEscape);

  //   return () => document.removeEventListener("keydown", handleEscape);
  // }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event) => {
    // WCAG 2.1: Users might click backdrop accidentally during form entry

    if (event.target === event.currentTarget) {
      // Let's NOT close on backdrop click for accessibility

      console.log("Backdrop clicked - not closing for accessibility");
    }
  };

  return createPortal(
    <FocusTrap>
      <div
        className="modal-backdrop"
        onClick={handleBackdropClick}
        role="presentation"
      >
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          aria-describedby="booking-modal-description"
          className="booking-modal japanese-glass-modal"
        >
          {/* Screen reader only description */}

          <div id="booking-modal-description" className="sr-only">
            Complete the booking form to reserve your table at Tonksu Den. Press
            Escape to close this dialog.
          </div>

          <BookingFlow onClose={onClose} modalTitleId="booking-modal-title" />
        </div>
      </div>
    </FocusTrap>,

    document.body
  );
}

export default BookingModal;
