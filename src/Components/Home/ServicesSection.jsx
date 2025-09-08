import React from "react";

const services = [
  {
    id: 1,
    title: "Application Security",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "https://source.unsplash.com/600x400/?cyber,security",
    icon: "https://cdn-icons-png.flaticon.com/512/1055/1055646.png",
  },
  {
    id: 2,
    title: "Cloud Security",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "https://source.unsplash.com/600x400/?cloud,technology",
    icon: "https://cdn-icons-png.flaticon.com/512/3176/3176362.png",
  },
  {
    id: 3,
    title: "Infrastructure Security",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "https://source.unsplash.com/600x400/?network,security",
    icon: "https://cdn-icons-png.flaticon.com/512/2920/2920284.png",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-[#f4f7fb] py-12 px-4">
      <div className="max-w-7xl mx-auto text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Our Security Services
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          We provide a wide range of cyber security services to protect your business infrastructure, applications, and data.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {services.map(({ id, title, description, image, icon }) => (
          <div
            key={id}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300"
          >
            {/* Card Image */}
            <div className="relative h-44 overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute -bottom-5 left-5">
                <div className="bg-[#f43f5e] w-12 h-12 rounded-full flex items-center justify-center shadow-md border-4 border-white">
                  <img src={icon} alt="icon" className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="pt-8 pb-4 px-5 text-left">
              <h3 className="text-base font-semibold text-gray-800 mb-2">
                {title}
              </h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                {description}
              </p>
              <a
                href="#"
                className="text-pink-600 font-medium text-sm hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
