import React from 'react';

const CertificatesSection = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      {/* Title Section: Centered */}
      <div className="text-center mb-12">
        <h2 className="text-2xl font-semibold text-blue-900 mb-2">Professionals</h2>
        <h3 className="text-4xl font-bold text-blue-800">Diplomas and Certificates of our Doctors</h3>
        <p className="text-base text-gray-600 mt-4">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using "Content here, content here", making it look like readable English.
        </p>
      </div>

      {/* Certificate Images Section: Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="flex justify-center">
          <img 
            src="https://via.placeholder.com/300x200" // Replace with actual certificate image
            alt="Certificate 1"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="flex justify-center">
          <img 
            src="https://via.placeholder.com/300x200" // Replace with actual certificate image
            alt="Certificate 2"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="flex justify-center">
          <img 
            src="https://via.placeholder.com/300x200" // Replace with actual certificate image
            alt="Certificate 3"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
}

export default CertificatesSection;
