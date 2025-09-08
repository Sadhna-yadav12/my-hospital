import React from "react";

const stats = [
  { number: "55K+", label: "Completed Projects" },
  { number: "200+", label: "Countries Served" },
  { number: "15+", label: "Expert Team Members" },
  { number: "100K+", label: "Happy Customers" },
];

const AchievementsSection = () => {
  return (
    <section className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-950 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Styled Badge Heading */}
        <div className="inline-block mb-4 px-4 py-1 bg-blue-700/40 border border-blue-300 text-blue-100 rounded-full text-xs sm:text-sm font-medium tracking-wide shadow-sm">
          🎯 Our Achievements
        </div>

        {/* Main Heading */}
        <h2 className="text-[22px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-semibold tracking-normal leading-snug mb-6 text-white">
          Delivering Impact-Driven Solutions with Innovation & Insight
        </h2>

        {/* Subheading */}
        <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg mb-12">
          Empowering businesses with data-driven technologies like AI, ML, and advanced analytics to reach global excellence.
        </p>

        {/* Stats Cards */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {stats.map(({ number, label }, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 w-40 sm:w-48 md:w-56 flex flex-col items-center transition hover:scale-105 hover:bg-white/20 duration-300 ease-in-out"
            >
              <div className="text-4xl font-bold mb-2 text-white">{number}</div>
              <div className="text-sm sm:text-base text-blue-100 text-center">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
