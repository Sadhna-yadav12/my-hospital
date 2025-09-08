import React, { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1588776814546-ec10c0d4b171?auto=format&fit=crop&w=1470&q=80",
    heading: "Compassionate Care When You Need It Most",
    description:
      "Providing world-class medical services with empathy and professionalism.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1580281657527-2b2b1e1e19cd?auto=format&fit=crop&w=1470&q=80",
    heading: "Advanced Technology for Accurate Diagnosis",
    description:
      "State-of-the-art equipment and skilled specialists for your health needs.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1504439904036-6e2f1d943334?auto=format&fit=crop&w=1470&q=80",
    heading: "Your Health, Our Priority",
    description:
      "Committed to delivering personalized and holistic healthcare services.",
  },
];

const HospitalBannerSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 7000); // 7 seconds auto slide
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[450px] md:h-[600px] overflow-hidden rounded-lg shadow-lg">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={`slide-${slide.id}`}
            className="w-full h-full object-cover brightness-90"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-blue-900/70"></div>

          {/* Centered Text Content */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 md:px-20 max-w-4xl mx-auto text-white">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-4 leading-tight drop-shadow-md">
              {slide.heading}
            </h1>
            <p className="mb-8 text-sm sm:text-base md:text-lg font-light drop-shadow-sm max-w-xl">
              {slide.description}
            </p>
            <button className="bg-white text-blue-900 font-semibold px-6 py-2 rounded shadow hover:bg-gray-100 transition text-sm w-max">
              Book Appointment
            </button>
          </div>
        </div>
      ))}

      {/* Navigation Arrows - Always visible */}
      <div className="absolute top-1/2 right-6 flex flex-col space-y-4 transform -translate-y-1/2 z-20">
        <button
          onClick={prevSlide}
          className="bg-blue-900/80 hover:bg-blue-900/95 p-3 rounded-md text-white transition shadow-lg"
          aria-label="Previous Slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="bg-blue-900/80 hover:bg-blue-900/95 p-3 rounded-md text-white transition shadow-lg"
          aria-label="Next Slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default HospitalBannerSlider;
