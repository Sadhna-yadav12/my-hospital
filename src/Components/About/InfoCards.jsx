import React from 'react';
import { FaUserMd, FaPhoneAlt, FaNotesMedical } from 'react-icons/fa';

const InfoCards = () => {
  const cards = [
    {
      title: 'Find Doctors Near You',
      description:
        'Our medical center is dedicated with commitment excellence we broad preventive routine checkups',
      actionText: 'View All Doctor',
      bgColor: 'bg-purple-300',
      icon: <FaUserMd size={30} className="text-indigo-900" />,
    },
    {
      title: '24/7 Hours Support',
      description:
        'We are committed to delivering healthcare services tailored meet needs of every patient our center equipped',
      actionText: 'Contact Us',
      bgColor: 'bg-blue-300',
      icon: <FaPhoneAlt size={30} className="text-indigo-900" />,
    },
    {
      title: 'Book An Appointments',
      description:
        'With a focus on compassionate environment where patient feel valued and well informed about their health',
      actionText: 'Request An Appointment',
      bgColor: 'bg-orange-300',
      icon: <FaNotesMedical size={30} className="text-indigo-900" />,
    },
  ];

  return (
    <div className="w-full py-10 px-4 md:px-10 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`rounded-xl ${card.bgColor} p-6 flex items-start gap-4 shadow-md transition-transform hover:scale-105 duration-200`}
          >
            {/* Icon on the Left */}
            <div className="bg-white rounded-full p-3">
              {card.icon}
            </div>

            {/* Content on the Right */}
            <div className="flex flex-col justify-between">
              <h3 className="text-lg md:text-xl font-bold text-indigo-900">{card.title}</h3>
              <p className="text-sm text-indigo-900 mt-1">{card.description}</p>
              <a
                href="#"
                className="text-sm font-semibold text-indigo-900 mt-3 hover:underline flex items-center gap-1"
              >
                {card.actionText} <span className="text-xl">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoCards;
