import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Our Services", to: "/services" },
    { label: "Global Requirement", to: "/global" },
    { label: "Contact Us", to: "/contact" },
    { label: "Blog", to: "/blog" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-md w-full fixed top-0 left-0 z-50">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between py-2 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="data:image/png;base64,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"
            alt="Logo"
            className="h-8 w-8 object-cover rounded-full"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 items-center text-sm lg:text-base font-medium">
          {navItems.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`transition ${
                isActive(to)
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA (Desktop) */}
        <div className="hidden md:flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg shadow">
          <div className="text-sm">
            <p className="font-semibold leading-4">Talk to an Expert</p>
            <p className="text-xs leading-4">+92 123 4567890</p>
          </div>
        </div>

        {/* Mobile Menu Button - Aligned Right */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-2xl font-bold text-blue-600 focus:outline-none mr-10"
            aria-label="Toggle menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-Down */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-200 transition-all duration-300 ease-in-out shadow-md ${
          isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <nav className="flex flex-col text-sm px-4 py-4 space-y-2">
          {navItems.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={toggleMenu}
              className={`block py-3 px-4 rounded-md transition ${
                isActive(to)
                  ? "text-blue-600 font-semibold bg-blue-50"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Mobile CTA */}
          <div className="mt-4 bg-blue-600 text-white p-4 rounded-lg space-y-1 text-center">
            <p className="text-sm font-semibold">Talk to an Expert</p>
            <p className="text-xs">+92 123 4567890</p>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
