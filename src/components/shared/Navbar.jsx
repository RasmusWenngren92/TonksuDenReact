import { assets } from "../../assets/assets";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    // Prevent background scrolling when mobile menu is open
    if (showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  return (
    <div className="absolute top-0 left-0 w-full z-10">
      {/* Navigation (Desktop) */}
      <nav className="container mx-auto flex py-4 px-6 md:px-2 lg:px-20 bg-transparent">
        {/* Logo*/}
        <a to="/">
          <img
            src={assets.logo2}
            className="h-20 justify-start"
            alt="Tonksu Den Logo"
          />
        </a>
      </nav>
    </div>
  );
};

export default Navbar;
