import React from 'react';

const HealthCareSection = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-12 bg-white space-y-8 md:space-y-0">
      {/* Left Side: Text and Buttons */}
      <div className="max-w-xl text-center md:text-left">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Bring Care to Your <span className="text-red-500">Home</span> With One Click
        </h2>
        <p className="text-gray-600 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300">
            About Us
          </button>
          <button className="px-6 py-2 bg-transparent border-2 border-blue-500 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition duration-300">
            Contact
          </button>
        </div>
      </div>

      {/* Right Side: Image and Doctor Info */}
      <div className="flex items-center justify-center md:justify-end">
        <div className="text-center md:text-left">
          <img
            src="https://via.placeholder.com/150"  // Replace with your image URL
            alt="Doctor"
            className="w-32 h-32 rounded-full mb-4 mx-auto md:mx-0"
          />
          <p className="text-lg font-semibold text-gray-800">Dr. Tyrone Grindle</p>
          <p className="text-gray-600">Greetings & Welcome</p>
        </div>
      </div>
    </section>
  );
};

export default HealthCareSection;
