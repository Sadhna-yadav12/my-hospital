import React from "react";

const ContactSection = () => {
  return (
    <section className="bg-[#0f172a] text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Top Header */}
        <div className="text-center mb-10">
          <button className="bg-gray-700 px-4 py-1 rounded-full text-sm mb-3">
            Contact Us
          </button>
          <h2 className="text-3xl font-bold">Let's Contact Our Experts</h2>
          <div className="mt-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Trustpilot_Logo.png"
              alt="Trustpilot"
              className="h-6 mx-auto"
            />
          </div>
        </div>

        {/* Contact Card */}
        <div className="bg-white text-black p-6 md:p-10 rounded-xl shadow-lg flex flex-col lg:flex-row gap-8">
          {/* Left Side - Form */}
          <div className="flex-1 space-y-4">
            <p className="text-sm">
              You can Reach us anytime via{" "}
              <a
                href="mailto:userpilot@gmail.com"
                className="text-blue-600 underline"
              >
                userpilot@gmail.com
              </a>
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border p-2 rounded-md w-full"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border p-2 rounded-md w-full"
              />
              <input
                type="text"
                placeholder="Phone"
                className="border p-2 rounded-md w-full"
              />
              <input
                type="email"
                placeholder="E-Mail"
                className="border p-2 rounded-md w-full"
              />
            </div>
            <select className="border p-2 rounded-md w-full">
              <option>Services</option>
              <option>General Consultation</option>
              <option>Pediatric Care</option>
              <option>Emergency</option>
            </select>
            <textarea
              placeholder="Write Message..."
              className="border p-2 rounded-md w-full h-24 resize-none"
            ></textarea>
            <div className="flex items-center gap-2 text-sm">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms">I agree to Terms & Conditions</label>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
              Submit Now
            </button>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-blue-600">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-blue-600">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-blue-600">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="text-blue-600">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Right Side - Info */}
          <div className="bg-blue-50 p-4 md:p-6 rounded-lg flex-1 space-y-4">
            <div className="flex -space-x-3">
              {[...Array(6)].map((_, i) => (
                <img
                  key={i}
                  src={`https://randomuser.me/api/portraits/thumb/men/${i + 10}.jpg`}
                  alt="team"
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
              MEET OUR TEAM 👋
            </button>
            <p className="text-sm">
              Monotonically reintermediate granular business virtualizations via
              client-focused materials.
            </p>
            <div className="flex items-center gap-2 text-blue-600 font-semibold">
              <span>📞</span> <span>+123 (4567) 890</span>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19805.70864148997!2d-0.1345638!3d51.5079138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604cb4c84b7d5%3A0x2467eb1e9d7b0d94!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1665411014083!5m2!1sen!2suk"
              width="100%"
              height="200"
              allowFullScreen=""
              loading="lazy"
              className="rounded-md border"
              title="Google Maps"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
