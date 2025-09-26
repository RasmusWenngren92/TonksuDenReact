import { useState } from "react";
import { useModal } from "../../hooks/useModal";
import Navbar from "../shared/Navbar";
import BookingModal from "../modal/BookingModal";

function Hero() {
  const [isLoading, setIsLoading] = useState(false);
  const { isOpen, openModal, closeModal } = useModal();

  const handleBookingClick = () => {
    setIsLoading(true);

    setTimeout(() => {
      openModal();
      setIsLoading(false);
    }, 300);
  };

  const handleAboutClick = () => {
    const aboutSection = document.getElementById("about-section");
    if (aboutSection) {
      aboutSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div>
      <Navbar />
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">頂 Tonksu Den</h1>
            <p className="hero-subtitle">
              Authentic Japanese Cuisine in Stockholm
            </p>
            <p className="hero-description">
              Experience the harmony of traditional flavors and modern
              presentation in the heart of Stockholm's dining scene
            </p>
          </div>

          <div className="hero-actions">
            <button
              onClick={handleBookingClick}
              disabled={isLoading}
              className="hero-btn hero-btn-primary"
              aria-label="Book a table at Tonksu Den"
            >
              {isLoading ? (
                <>
                  <span className="btn-spinner"></span>
                  Opening Booking...
                </>
              ) : (
                "Reserve Your Table"
              )}
            </button>

            <button
              onClick={handleAboutClick}
              className="hero-btn hero-btn-secondary"
              aria-label="Learn more about Tonksu Den"
            >
              Discover Our Story
            </button>
            <BookingModal isOpen={isOpen} onClose={closeModal} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
