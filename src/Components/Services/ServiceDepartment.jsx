import React from "react";
import { FaHeartbeat } from "react-icons/fa";
import { GiBrain } from "react-icons/gi";
import { GiKidneys } from "react-icons/gi";
import { MdLocalHospital } from "react-icons/md";

const ServiceDepartment = () => {
  const items = [
    {
      icon: <FaHeartbeat className="text-4xl text-cyan-500" />,
      title: "Cardiology",
      desc: "Lorem Ipsum is simply dummy text of the printing",
    },
    {
      icon: <GiBrain className="text-4xl text-cyan-500" />,
      title: "Neurology",
      desc: "Lorem Ipsum is simply dummy text of the printing",
    },
    {
      icon: <GiKidneys className="text-4xl text-cyan-500" />,
      title: "Urology",
      desc: "Lorem Ipsum is simply dummy text of the printing",
    },
  ];

  return (
    <section className="py-16 px-6 md:px-20 bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-2 text-cyan-600 font-semibold">
          <MdLocalHospital />
          <span>Services</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Our <span className="text-cyan-600">Departments</span>
        </h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          It has survived not only five centuries, but also the leap into
          electronic typesetting, remaining essentially unchanged.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-8 text-center hover:shadow-xl transition"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-cyan-100">
                {item.icon}
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">
              {item.title}
            </h3>
            <p className="text-gray-500 mt-2">{item.desc}</p>
            <a
              href="#"
              className="text-cyan-600 font-medium mt-4 inline-block hover:underline"
            >
              Learn More →
            </a>
          </div>
        ))}
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-8 text-center hover:shadow-xl transition"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-cyan-100">
                {item.icon}
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">
              {item.title}
            </h3>
            <p className="text-gray-500 mt-2">{item.desc}</p>
            <a
              href="#"
              className="text-cyan-600 font-medium mt-4 inline-block hover:underline"
            >
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceDepartment;
