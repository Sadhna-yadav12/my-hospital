import React from "react";
import { FaHeartbeat, FaUserMd, FaClinicMedical, FaStethoscope } from "react-icons/fa";
import { motion } from "framer-motion";

const MedicalNetworkPro = () => {
  const features = [
    { title: "Quality Control System", icon: <FaHeartbeat /> },
    { title: "Highly Professional Staff", icon: <FaUserMd /> },
    { title: "Medical And Surgical Services", icon: <FaClinicMedical /> },
    { title: "Outpatient Services", icon: <FaStethoscope /> },
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Decorative blob shapes */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-20 w-96 h-96 bg-green-200 rounded-full opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 transform translate-x-1/2 translate-y-20 w-80 h-80 bg-blue-200 rounded-full opacity-30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 relative z-10">
        {/* Left - Text + Features */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 max-w-lg"
        >
          <p className="text-green-600 font-semibold text-sm tracking-widest mb-3 inline-flex items-center">
            <span className="w-1 h-4 bg-green-600 mr-2 inline-block"></span>
            WHY CHOOSE HINTON
          </p>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
  Smarter Healthcare Connections<br />
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">
    Through a Reliable Medical Directory
  </span>
</h2>

          <p className="text-gray-700 mb-10 leading-relaxed">
            Compassionate and personalized care: where each patient is treated with respect,
            confidence, and clarity. We ensure you always feel supported and well-informed.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.12)" }}
                className="flex items-start bg-white rounded-2xl p-5 shadow-md transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mr-4 text-xl">
                  {item.icon}
                </div>
                <span className="text-gray-900 font-semibold">{item.title}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition duration-300"
            >
              Discover More &rarr;
            </motion.button>

            <div className="flex items-center gap-4">
              <div className="bg-gray-100 p-3 rounded-full shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 6l-10 7L2 6" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500">Support Email</p>
                <a
                  href="mailto:support@hinton.com"
                  className="text-gray-900 font-semibold text-sm"
                >
                  support@hinton.com
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right - Images + Stats Overlay */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 relative max-w-xl w-full"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1588776814546-70c9be74b99a?auto=format&fit=crop&w=600&q=80"
              alt="Medical Team"
              className="w-full h-[400px] object-cover"
            />
          </div>

          <div className="absolute bottom-8 left-8 w-44 h-28 rounded-xl overflow-hidden shadow-lg border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=400&q=80"
              alt="Doctor assisting patient"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Stats Overlay */}
          <div className="absolute top-8 right-8 bg-white bg-opacity-90 rounded-2xl p-4 shadow-xl">
            <p className="text-gray-800 font-bold text-lg">1,200+</p>
            <p className="text-green-600 text-sm">Trusted Professionals</p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default MedicalNetworkPro;
