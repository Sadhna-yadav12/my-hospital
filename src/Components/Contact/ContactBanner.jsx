import React from "react";

const ContactBanner = () => {
  return (
    <section
      className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center text-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/assets/contact-banner.jpg')", // apni image ka path yaha do
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <h1 className="relative text-3xl md:text-5xl font-bold text-white z-10">
        Contact Us
      </h1>
    </section>
  );
};

export default ContactBanner;
