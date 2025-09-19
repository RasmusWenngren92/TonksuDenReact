function About() {
  const handleMenuClick = () => {
    // Link to your MVC menu
    window.open(
      import.meta.env.VITE_MVC_MENU_URL || "#",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCallClick = () => {
    window.location.href = "tel:+46123456789";
  };

  return (
    <section id="about-section" className="about-section">
      <div className="about-container">
        {/* Section Header */}
        <div className="about-header">
          <h2 className="about-title">Our Story</h2>
          <p className="about-subtitle">
            Where tradition meets innovation in every dish
          </p>
        </div>

        {/* Main Content */}
        <div className="about-content">
          {/* Story Text */}
          <div className="about-story">
            <p className="story-paragraph">
              At Tonksu Den, we believe that authentic Japanese cuisine is more
              than just food—it's an art form that tells the story of
              centuries-old traditions. Our chefs combine time-honored
              techniques with the finest seasonal ingredients to create dishes
              that honor the past while embracing the present.
            </p>
            <p className="story-paragraph">
              From our carefully crafted sushi to our signature tonkatsu, every
              dish is prepared with meticulous attention to detail. We source
              fresh, high-quality ingredients and follow traditional Japanese
              cooking methods to ensure an authentic dining experience in the
              heart of Stockholm.
            </p>
          </div>

          {/* Restaurant Features */}
          <div className="about-features">
            <div className="feature-grid">
              <div className="feature-item">
                <div className="feature-icon">🍱</div>
                <h3 className="feature-title">Authentic Cuisine</h3>
                <p className="feature-description">
                  Traditional recipes passed down through generations, prepared
                  with modern precision
                </p>
              </div>

              <div className="feature-item">
                <div className="feature-icon">🌿</div>
                <h3 className="feature-title">Fresh Ingredients</h3>
                <p className="feature-description">
                  Daily sourced ingredients and seasonal specialties for the
                  highest quality
                </p>
              </div>

              <div className="feature-item">
                <div className="feature-icon">🏮</div>
                <h3 className="feature-title">Serene Atmosphere</h3>
                <p className="feature-description">
                  A peaceful dining environment that reflects Japanese aesthetic
                  principles
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact & Menu Section */}
        <div className="about-actions">
          <div className="action-card">
            <h3 className="card-title">Explore Our Menu</h3>
            <p className="card-description">
              Discover our selection of authentic Japanese dishes, from
              traditional sushi to seasonal specialties.
            </p>
            <button
              onClick={handleMenuClick}
              className="action-btn btn-primary"
            >
              View Full Menu
            </button>
          </div>

          <div className="action-card">
            <h3 className="card-title">Visit Us Today</h3>
            <div className="contact-info">
              <div className="contact-item">
                <strong>Address:</strong>
                <span>Östermalm, Stockholm, Sweden</span>
              </div>
              <div className="contact-item">
                <strong>Hours:</strong>
                <span>Mon-Sun: 11:00 - 22:00</span>
              </div>
              <div className="contact-item">
                <strong>Phone:</strong>
                <a href="tel:+46123456789">+46 123 456 789</a>
              </div>
            </div>
            <button
              onClick={handleCallClick}
              className="action-btn btn-secondary"
            >
              Call Restaurant
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
