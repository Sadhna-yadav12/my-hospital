import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const MainHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Departments", path: "/departments" },
    { name: "Doctors", path: "/doctors" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* LEFT: Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold text-[#1f3c60]">
              Medilab
            </Link>
          </div>

          {/* RIGHT: Menu + Appointment Button */}
          <div className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-gray-700 hover:text-[#1f3c60] border-b-2 border-transparent hover:border-[#1f3c60] transition ${
                  location.pathname === item.path ? "border-[#1f3c60]" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/appointment"
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Appointment
            </Link>
          </div>

          {/* Hamburger Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 focus:outline-none text-3xl"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-4 bg-white shadow-md space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="block py-2 text-gray-700 hover:text-[#1f3c60] transition"
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/appointment"
            className="bg-red-600 text-white rounded hover:bg-red-700 transition px-3 py-1.5 text-center"
          >
            Appointment
          </Link>
        </div>
      )}
    </header>
  );
};

export default MainHeader;
