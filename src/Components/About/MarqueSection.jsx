import React from "react";
import { GiHealthNormal } from "react-icons/gi"; // Medical icon

const MarqueeBanner = () => {
  const phrases = [
    "Home Visits",
    "Online Consultation",
    "Quality Healthcare",
    "Doctor On Call",
    "Emergency Support",
  ];

  return (
    <div className="w-full overflow-hidden bg-white py-4">
      <div
        className="marquee whitespace-nowrap flex items-center animate-marquee text-3xl font-extrabold text-gray-800"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {phrases.map((text, index) => (
          <span key={index} className="mx-8 flex items-center gap-4 text-outline">
            {text}
            <GiHealthNormal className="text-red-500 text-4xl" />
          </span>
        ))}

        {/* Repeat for seamless scroll */}
        {phrases.map((text, index) => (
          <span key={`repeat-${index}`} className="mx-8 flex items-center gap-4 text-outline">
            {text}
            <GiHealthNormal className="text-red-500 text-4xl" />
          </span>
        ))}
      </div>

      <style>
        {`
          @keyframes marquee {
            0%   { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }

          .animate-marquee {
            animation: marquee 25s linear infinite;
            min-width: max-content;
          }

          .text-outline {
            -webkit-text-stroke: 1px #9ca3af;
            color: transparent;
          }
        `}
      </style>
    </div>
  );
};

export default MarqueeBanner;
