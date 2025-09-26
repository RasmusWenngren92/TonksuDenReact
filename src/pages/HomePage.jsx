import { useModal } from "../hooks/useModal";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import BookingModal from "../components/modal/BookingModal";

export default function HomePage() {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <Hero onBookClick={openModal} />
      <About />
      <BookingModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}
