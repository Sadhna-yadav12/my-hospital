import React, { useState, useEffect } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaAngleDoubleRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPinterestP,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  // Scroll progress calculation
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (scrollTop / scrollHeight) * 100;
      setScrollPercent(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // SVG circle progress calculations
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <>
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* 1. Logo & Company Info */}
          <div>
            <h2 className="text-3xl font-extrabold mb-4 tracking-wide">
              YourLogo
            </h2>
            <p className="text-gray-400 leading-relaxed mb-2 text-sm md:text-base">
              We are a leading company in providing quality products and
              services.
            </p>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Our mission is to deliver excellence and customer satisfaction.
            </p>
          </div>

          {/* 2. Menu and Contact side by side */}
          <div className="grid grid-cols-2 gap-6">
            {/* Menu */}
            <div>
              <h3 className="text-xl font-semibold mb-4 tracking-wide uppercase text-white-400">
                Quick Links
              </h3>
              <ul className="space-y-3 text-gray-400 text-sm md:text-base">
                {["Home", "About", "Services", "Contact"].map((item) => (
                  <li
                    key={item}
                    className="flex items-center space-x-2 hover:text-cyan-400 transition-colors duration-300 cursor-pointer font-medium"
                  >
                    <FaAngleDoubleRight className="text-cyan-400" />
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Now */}
            <div>
              <h3 className="text-xl font-semibold mb-4 tracking-wide uppercase text-white-400">
                Contact Now
              </h3>
              <p className="text-gray-400 mb-3 text-sm md:text-base flex items-center space-x-2">
                <FaPhoneAlt className="text-cyan-400" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  +1 234 567 890
                </a>
              </p>
              <p className="text-gray-400 mb-3 text-sm md:text-base flex items-center space-x-2">
                <FaEnvelope className="text-cyan-400" />
                <a
                  href="mailto:info@company.com"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  info@company.com
                </a>
              </p>
              <p className="text-gray-400 text-sm md:text-base flex items-center space-x-2">
                <FaMapMarkerAlt className="text-cyan-400" />
                <span>123 Main Street, City, Country</span>
              </p>
            </div>
          </div>

          {/* 3. Newsletter & Social Icons */}
          <div className="bg-[#0c1a35] text-white p-6 rounded-lg w-full max-w-sm shadow-md">
            {/* Heading */}
            <h3 className="text-xl font-bold mb-1">Newsletter</h3>
            <p className="text-sm text-gray-300 mb-4">
              Subscribe our Latest Newsletter
            </p>

            {/* Email Form */}
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Enter Your Email..."
                className="w-full px-4 py-2 rounded border border-gray-500 bg-transparent text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded transition duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </footer>

      {/* Bottom Footer Bar Full Width */}
      <div className="bg-[#061c39] py-3 px-6 w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left text */}
          <p className="text-sm text-white">© 2025 Designed By Barrownz Group</p>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* Social icons */}
            <a
              href="#"
              className="bg-[#1e2d4b] hover:bg-[#3b5de1] rounded-full p-2 text-white text-sm transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-[#1e2d4b] hover:bg-[#3b5de1] rounded-full p-2 text-white text-sm transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-[#1e2d4b] hover:bg-[#3b5de1] rounded-full p-2 text-white text-sm transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="bg-[#1e2d4b] hover:bg-[#3b5de1] rounded-full p-2 text-white text-sm transition"
            >
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      {/* Back to top button fixed at bottom right always visible */}
      <button
        aria-label="Back to top"
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center text-white shadow-lg hover:bg-gray-800 transition z-50"
      >
        {/* SVG circle progress */}
        <svg
          className="absolute top-0 left-0 w-12 h-12 transform rotate-[-90deg]"
          width="48"
          height="48"
        >
          <circle
            stroke="#fff"
            fill="transparent"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            r={radius}
            cx="24"
            cy="24"
          />
        </svg>

        {/* Arrow Icon */}
        <FaArrowUp className="relative z-10" size={20} />
      </button>
    </>
  );
};

export default Footer;
