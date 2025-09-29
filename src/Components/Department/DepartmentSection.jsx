import React from "react";

const DepartmentsPage = () => {
  const departments = [
    {
      name: "Panchakarma",
      desc: "Detoxify and rejuvenate your body with traditional Panchakarma therapies.",
      img: "https://via.placeholder.com/300x200",
    },
    {
      name: "Kayachikitsa",
      desc: "General medicine in Ayurveda focusing on lifestyle and internal healing.",
      img: "https://via.placeholder.com/300x200",
    },
    {
      name: "Shalya Tantra",
      desc: "Ayurvedic surgical techniques combined with natural healing.",
      img: "https://via.placeholder.com/300x200",
    },
    {
      name: "Shalakya Tantra",
      desc: "Specialized treatments for eyes, nose, ears, and throat.",
      img: "https://via.placeholder.com/300x200",
    },
    {
      name: "Stri Roga & Prasuti Tantra",
      desc: "Women’s health & pregnancy care with Ayurveda.",
      img: "https://via.placeholder.com/300x200",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative bg-green-900 text-white h-[60vh] flex items-center justify-center">
        <img
          src="https://via.placeholder.com/1600x600"
          alt="Departments Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <h1 className="relative text-4xl md:text-6xl font-bold">Our Departments</h1>
      </div>

      {/* Intro Section */}
      <section className="max-w-6xl mx-auto py-12 px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold mb-4 text-green-800">
          Healing Through Ayurveda
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          At Rudramayurveda, our specialized departments provide holistic care
          rooted in the ancient science of Ayurveda. Each department focuses on
          restoring balance and promoting natural healing.
        </p>
      </section>

      {/* Departments Grid */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center text-green-800">
          Our Specialized Departments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={dept.img}
                alt={dept.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-800 mb-2">
                  {dept.name}
                </h3>
                <p className="text-gray-600">{dept.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-green-50 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-green-800">
            Why Choose Rudramayurveda?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white shadow-md rounded-xl">
              <h3 className="font-bold text-green-700">Experienced Doctors</h3>
              <p className="text-gray-600 mt-2">
                Team of expert Ayurvedic practitioners with years of experience.
              </p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-xl">
              <h3 className="font-bold text-green-700">Holistic Healing</h3>
              <p className="text-gray-600 mt-2">
                Focus on body, mind & spirit for complete well-being.
              </p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-xl">
              <h3 className="font-bold text-green-700">Natural Remedies</h3>
              <p className="text-gray-600 mt-2">
                Safe, natural, and sustainable treatments without side effects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-green-800 text-white text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Book Your Appointment Today
        </h2>
        <p className="mb-6">
          Start your journey towards holistic wellness with Rudramayurveda.
        </p>
        <button className="bg-white text-green-800 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default DepartmentsPage;
