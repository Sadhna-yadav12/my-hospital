import React from 'react';
import { FaStethoscope, FaUserMd, FaPhoneAlt } from 'react-icons/fa';

const HealthcareSection = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">

        {/* LEFT - Doctor image */}
        <div className="w-full h-full">
          <div className="h-full">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80"
              alt="Doctor"
              className="rounded-3xl w-full h-full object-cover shadow-lg"
            />
          </div>
        </div>

        {/* RIGHT - Content */}
        <div className="flex flex-col justify-center space-y-6">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full w-fit">
            <FaStethoscope size={14} />
            About Us
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Your Health, Our Top Priority — Always.
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 text-base leading-relaxed">
            At Mediview, we provide personalized care through experienced doctors and advanced medical technology. 
            Whether it’s a regular check-up or specialized consultation, your health is in expert hands.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <FaUserMd size={20} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800">Qualified Experts</h4>
                <p className="text-sm text-gray-600">
                  Our team includes top-certified doctors across all major specialties.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <FaStethoscope size={20} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800">Advanced Facilities</h4>
                <p className="text-sm text-gray-600">
                  We use modern medical equipment to ensure accurate diagnosis and treatment.
                </p>
              </div>
            </div>
          </div>

          {/* CTA + Contact */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-6">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm hover:bg-blue-700 transition">
              Learn More About Us →
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <FaPhoneAlt className="text-blue-600" />
              <span>Emergency Line: +1 (234) 567-890</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthcareSection;
