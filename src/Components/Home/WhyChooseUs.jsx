import React from "react";
import { FaClock, FaUsers, FaTools, FaDollarSign } from "react-icons/fa";

const features = [
  {
    icon: <FaClock className="text-red-500 w-6 h-6" />,
    title: "24/7 Online Support",
    desc: "Our Cool Care Emergency and Service is available 24/7",
  },
  {
    icon: <FaUsers className="text-red-500 w-6 h-6" />,
    title: "Expert Cleaning Team",
    desc: "Proper calibration of your AC system ensures even cooling",
  },
  {
    icon: <FaTools className="text-red-500 w-6 h-6" />,
    title: "Professional Service",
    desc: "Air conditioning system is best for your home cooling",
  },
  {
    icon: <FaDollarSign className="text-red-500 w-6 h-6" />,
    title: "Affordable Price",
    desc: "We provide reliable AC repair services at competitive prices",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-[#fff8f5]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/your-image.png"  // Replace with your image path
            alt="AC Solutions"
            className="rounded-lg shadow-lg max-w-full h-auto"
          />
        </div>

        {/* Right Text Content */}
        <div className="md:w-1/2">
          <p className="text-red-500 font-semibold mb-3 flex items-center gap-2">
            ❀ WHY CHOOSE US
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c1a3e] mb-8 leading-snug">
            Reliable AC Solutions Backed by Experience and Trust
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-4 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer"
              >
                <div>{icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0c1a3e]">{title}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-10 bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700 transition">
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
