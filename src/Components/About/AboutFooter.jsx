import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

const AboutFooter = () => {
  return (
    <section className="bg-gradient-to-r from-purple-400 to-blue-500 text-white py-16 px-6 md:px-20">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Content */}
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-3xl md:text-5xl font-bold leading-snug">
            Start Your Journey to <br /> Better Health Now
          </h1>
          <p className="text-lg text-gray-200 mt-4">
            Contact us today to schedule your appointment and embark on your journey to better health.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition">
              Schedule an Appointment
            </button>
            <a
              href="tel:9075550101"
              className="flex items-center gap-2 bg-white text-gray-800 px-5 py-3 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaPhoneAlt className="text-indigo-600" />
              (907) 555-0101
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end w-full md:w-1/2">
          <img
            src="https://via.placeholder.com/400x400.png?text=Doctor+Image"
            alt="Doctor"
            className="rounded-2xl max-w-xs md:max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutFooter;
