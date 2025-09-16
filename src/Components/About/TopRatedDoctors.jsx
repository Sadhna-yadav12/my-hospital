import React from 'react';
import {
  FaStar,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaHeart,
  FaShareAlt,
  FaPhoneAlt,
} from 'react-icons/fa';

const doctors = [
  {
    id: 1,
    name: 'Dr. Demetrius Wright',
    specialty: 'Pathologist',
    degrees: 'MBBS, MD, DM, PhD',
    location: '42 Main Drive Florida 10306',
    rating: 5.0,
    image: 'https://randomuser.me/api/portraits/men/10.jpg',
  },
  {
    id: 2,
    name: 'Dr. Patrick Smith',
    specialty: 'Cardiologist',
    degrees: 'MBBS, PhD',
    location: '678 Wetmore St, Florida, USA',
    rating: 5.0,
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    id: 3,
    name: 'Dr. Brenton Ottinger',
    specialty: 'Neurologist',
    degrees: 'MBBS, MD, DM, PhD, FCPS',
    location: '201 James St, New York, USA',
    rating: 5.0,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 4,
    name: 'Dr. Scott Graham',
    specialty: 'Gynecologist',
    degrees: 'MBBS, DM, PhD',
    location: '44A Marine Rd, Florida, USA',
    rating: 5.0,
    image: 'https://randomuser.me/api/portraits/women/11.jpg',
  },
];

const TopRatedDoctors = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <p className="text-green-600 font-semibold text-sm mb-2">• HINTON TEAM •</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Meet The Top Rated Doctors
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl shadow-md p-5 flex flex-col justify-between transition hover:shadow-xl"
            >
              {/* Image + Icons */}
              <div className="relative">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-52 object-cover rounded-xl"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <button className="bg-white p-1.5 rounded-full shadow text-gray-600 hover:text-red-500 transition">
                    <FaHeart size={14} />
                  </button>
                  <button className="bg-white p-1.5 rounded-full shadow text-gray-600 hover:text-blue-500 transition">
                    <FaShareAlt size={14} />
                  </button>
                </div>
              </div>

              {/* Specialty + Rating */}
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-md">
                  {doc.specialty}
                </span>
                <span className="text-yellow-500 flex items-center gap-1 text-sm">
                  <FaStar size={14} /> {doc.rating}
                </span>
              </div>

              {/* Doctor Info */}
              <h3 className="text-md font-semibold mt-2 text-gray-800">{doc.name}</h3>
              <p className="text-sm text-gray-600">{doc.degrees}</p>

              <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                <FaMapMarkerAlt className="text-blue-500" size={14} />
                {doc.location}
              </div>

              {/* Buttons */}
              <div className="mt-4 flex justify-between items-center gap-2">
                <button className="flex-1 bg-purple-100 text-purple-600 text-sm py-2 rounded-lg hover:bg-purple-200 flex items-center justify-center gap-2">
                  <FaCalendarCheck />
                  Availability
                </button>
                <button className="flex-1 bg-gray-100 text-gray-800 text-sm py-2 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-2">
                  <FaPhoneAlt />
                  Book Today
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRatedDoctors;
