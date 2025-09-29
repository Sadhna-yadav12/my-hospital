import React, { useState } from "react";

const TopHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* HEADER TOP BAR */}
      <div className="bg-[#001C48] text-white text-sm w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center py-2 space-y-2 md:space-y-0">

            {/* LEFT SECTION: PHONE | EMAIL | TIMING */}
            <div className="flex flex-wrap justify-center md:justify-start items-center text-center md:text-left space-x-0 sm:space-x-4">
              <div className="flex items-center px-2">
                <span className="font-semibold">Phone:</span>&nbsp;+91 9555744498
              </div>

              <div className="hidden md:block border-l border-gray-400 h-4 mx-3"></div>

              <div className="flex items-center px-2">
                <span className="font-semibold">Email:</span>&nbsp;abhishekyadav2294@gmail.com
              </div>

              <div className="hidden md:block border-l border-gray-400 h-4 mx-3"></div>

              <div className="flex items-center px-2">
                <span className="font-semibold">Mon-Sat:</span>&nbsp;8:00AM - 7:00PM
              </div>
            </div>

            {/* RIGHT SECTION: LOGIN + SOCIAL ICONS */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                {/* LOGIN BUTTON */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center hover:underline"
                >
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5.121 17.804A4 4 0 007 21h10a4 4 0 001.879-3.196M15 11a3 3 0 10-6 0m6 0a3 3 0 11-6 0m6 0H9"
                    />
                  </svg>
                  Login
                </button>

                {/* SOCIAL ICONS */}
                <div className="flex items-center space-x-2">
                  <a href="#" className="hover:text-green-400 transition">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 .01 5.36.01 12A11.88 11.88 0 001.7 17.6L0 24l6.59-1.72a11.9 11.9 0 005.41 1.33h.01c6.63 0 12-5.36 12-12a11.92 11.92 0 00-3.49-8.13zM12 22a9.94 9.94 0 01-5.06-1.37l-.36-.22-3.91 1.02 1.04-3.8-.23-.39A10 10 0 1122 12c0 5.52-4.48 10-10 10zm5.19-7.55c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.6.14s-.69.88-.85 1.06c-.16.18-.31.2-.58.07a8.13 8.13 0 01-2.4-1.48 9.07 9.07 0 01-1.66-2.07c-.17-.29-.02-.45.13-.6.14-.14.3-.35.45-.52.15-.17.2-.29.3-.48.1-.18.05-.36-.02-.5-.08-.14-.6-1.44-.82-1.97-.22-.52-.45-.45-.6-.46l-.51-.01a.97.97 0 00-.7.33c-.24.26-.92.9-.92 2.2s.95 2.55 1.09 2.73c.13.18 1.87 2.85 4.54 4 .63.27 1.12.43 1.5.55.63.2 1.21.17 1.67.1.51-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31z" />
                    </svg>
                  </a>

                  <a href="#" className="hover:text-pink-400 transition">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5.75-.88a1.12 1.12 0 11-2.24 0 1.12 1.12 0 012.24 0z" />
                    </svg>
                  </a>

                  <a href="#" className="hover:text-blue-400 transition">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12a10 10 0 10-11.5 9.87v-7h-2v-2.87h2v-2.2c0-2 1.2-3.13 3-3.13.87 0 1.79.16 1.79.16v2h-1.01c-1 0-1.31.62-1.31 1.25v1.92h2.23L16 14.87h-2v7A10 10 0 0022 12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL LOGIN FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50 px-4 overflow-auto">
          <div className="bg-white w-full max-w-md p-6 mt-20 mb-10 rounded-lg relative shadow-lg">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-3 text-gray-600 hover:text-black text-2xl"
            >
              &times;
            </button>

            {/* Form Title */}
            <h2 className="text-xl font-bold mb-4 text-center text-[#001C48]">
              Login Form
            </h2>

            {/* Form */}
            <form className="space-y-4">
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Address
                </label>
                <input
                  type="text"
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your address"
                />
              </div>
              <div>
                <label className="block font-medium text-sm text-gray-700">
                  Message
                </label>
                <textarea
                  className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your message"
                  rows="3"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#001C48] text-white py-2 rounded-md hover:bg-blue-800 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default TopHeader;
