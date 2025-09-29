import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const MainHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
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
              Rudramayurveda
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
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Appointment
            </button>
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
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <button
            onClick={() => {
              setIsModalOpen(true);
              setMobileMenuOpen(false);
            }}
            className="bg-red-600 text-white rounded hover:bg-red-700 transition px-3 py-1.5 text-center w-full"
          >
            Appointment
          </button>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50 px-4 overflow-auto">
          <div className="bg-white w-full max-w-md p-6 mt-20 mb-10 rounded-lg relative shadow-lg">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-3 text-gray-600 hover:text-black text-2xl"
              aria-label="Close Modal"
            >
              &times;
            </button>

            {/* Form Title */}
            <h2 className="text-xl font-bold mb-4 text-center text-[#001C48]">
              Appointment Form
            </h2>

            {/* Form */}
            <form className="space-y-4">
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Address
                </label>
                <input
                  type="text"
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your address"
                />
              </div>
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Message
                </label>
                <textarea
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your message"
                  rows="3"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#001C48] text-white py-2 rounded-md hover:bg-blue-800 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default MainHeader;
