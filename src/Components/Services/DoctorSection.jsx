import React from 'react';

const DoctorSection = () => {
  return (
    <section className="container mx-auto p-4 md:flex md:items-center md:justify-between md:space-x-8">
      {/* Left Section: Image */}
      <div className="mb-6 md:w-1/2">
        <img
          src="https://via.placeholder.com/300"  // Replace with the actual image
          alt="Doctor"
          className="rounded-full w-full max-w-[300px] mx-auto md:max-w-[500px]"
        />
      </div>
      
      {/* Right Section: Text */}
      <div className="md:w-1/2">
        <h2 className="text-2xl font-semibold text-blue-900 mb-4">Who We Are</h2>
        <h3 className="text-4xl font-bold text-blue-800 mb-6">
          We are Achieve the Success of Treatment
        </h3>
        <p className="text-base text-gray-600 mb-6">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
        </p>
        
        {/* Key Points (Divided into two rows) */}
        <div className="grid grid-cols-2 gap-8 mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
              <i className="fas fa-user-md"></i>  {/* Replace with proper icon */}
            </div>
            <p className="font-medium">Specialist Doctor</p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
              <i className="fas fa-certificate"></i>  {/* Replace with proper icon */}
            </div>
            <p className="font-medium">Certified Medicine</p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
              <i className="fas fa-ambulance"></i>  {/* Replace with proper icon */}
            </div>
            <p className="font-medium">Emergency Cases</p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
              <i className="fas fa-clock"></i>  {/* Replace with proper icon */}
            </div>
            <p className="font-medium">24x7 Support</p>
          </div>
        </div>
        
        {/* Learn More Button */}
        <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition duration-300">
          Learn More
        </button>
      </div>
    </section>
  );
}

export default DoctorSection;
