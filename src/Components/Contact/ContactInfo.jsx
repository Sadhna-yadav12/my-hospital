import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

const ContactInfo = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-gray-50">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-sm uppercase tracking-wider text-gray-500">
          Always Get In Touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">
          We'r Ready To <span className="text-red-500">Serve You</span>
        </h2>
        <p className="text-gray-500 mt-4">
          Lorem ipsum dolor amet consectetur adipiscing eliteiuim sete eiusmod
          tempor incididunt ut labore etnalom dolore magna aliqua udiminimate
          veniam quis norud.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition">
          <div className="flex justify-center mb-4 text-4xl text-blue-500">
            <FaPhoneAlt />
          </div>
          <h3 className="font-semibold text-gray-800">Have Query? Contact Us</h3>
          <p className="font-bold text-lg mt-1">0800 233 511 111</p>
          <p className="text-gray-500 mt-3">
            Amet consectetur adipisicing eliteiuim sete eiuode tempor incididunt.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition">
          <div className="flex justify-center mb-4 text-4xl text-red-500">
            <MdOutlineEmail />
          </div>
          <h3 className="font-semibold text-gray-800">Drop Us A Line</h3>
          <p className="font-bold text-lg mt-1">info@example.com</p>
          <p className="text-gray-500 mt-3">
            Amet consectetur adipisicing eliteiuim sete eiuode tempor incididunt.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition">
          <div className="flex justify-center mb-4 text-4xl text-green-500">
            <FaMapMarkerAlt />
          </div>
          <h3 className="font-semibold text-gray-800">Come & Meet Us</h3>
          <p className="font-bold text-lg mt-1">5th Ave, Alteringham</p>
          <p className="text-gray-500 mt-3">
            Amet consectetur adipisicing eliteiuim sete eiuode tempor incididunt.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
