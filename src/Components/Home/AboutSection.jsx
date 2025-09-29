import React from "react";

const AboutSection = () => {
  return (
    <section className="w-full bg-gray-50 py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* LEFT IMAGE */}
        <div className="w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1603398938378-05c4a9f72c8a?auto=format&fit=crop&w=800&q=80"
            alt="Doctor or Hospital"
            className="w-full h-auto rounded-lg shadow-xl"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#001C48] mb-4">
            Caring For Life. Leading Through Innovation.
          </h2>

          <p className="text-gray-700 text-base sm:text-lg mb-5 leading-relaxed text-justify">
            Our hospital is dedicated to offering exceptional healthcare with
            advanced medical technology and a compassionate team. We have
            decades of experience and a commitment to personalized patient care.
          </p>

          <p className="text-gray-700 text-base sm:text-lg mb-6 leading-relaxed text-justify">
            From preventive services to complex treatments, we ensure every
            individual receives world-class attention with empathy and integrity.
          </p>

          {/* Signature Section */}
          <div className="mt-8">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Signature_of_Hippocrates.svg"
              alt="Doctor Signature"
              className="w-36 h-auto mb-2"
            />
            <h4 className="text-xl font-semibold text-[#001C48]">Dr. Abhishek Yadav</h4>
            <p className="text-sm text-gray-500">Chief Medical Officer</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
