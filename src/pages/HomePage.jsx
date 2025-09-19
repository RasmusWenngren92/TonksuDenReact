import { useEffect } from "react";
import { useModal } from "../hooks/useModal";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import BookingModal from "../components/modal/BookingModal";
import { BookingProvider } from "../contexts/BookingContext";

function HomePage({ showBookingModal = false }) {
  const { isBookingOpen, openBookingModal, closeBookingModal } = useModal();

  useEffect(() => {
    if (showBookingModal) {
      openBookingModal();
    }
  }, [showBookingModal, openBookingModal]);

  return (
    <>
      <Hero />
      <About />
      <BookingProvider>
        {isBookingOpen && (
          <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />
        )}
      </BookingProvider>
    </>
  );
}

export default HomePage;
