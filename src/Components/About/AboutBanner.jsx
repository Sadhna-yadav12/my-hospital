import React from 'react';

const AboutBanner = () => {
  return (
    <div className="w-full">
      {/* Banner Section */}
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
        {/* ✅ Working Online Image */}
        <img
          src="https://images.unsplash.com/photo-1620876309000-1b5d52b4f41e?auto=format&fit=crop&w=1600&q=80"
          alt="Banner"
          className="w-full h-full object-cover"
        />

        {/* Overlay and Centered Text */}
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-3xl md:text-5xl font-bold mb-3">About Us</h1>
          <p className="text-white text-lg md:text-2xl max-w-2xl">
            Premium Handcrafted Resin Tables and Elegant Furniture Creations.
          </p>
        </div>
      </div>

     
    </div>
  );
};

export default AboutBanner;
