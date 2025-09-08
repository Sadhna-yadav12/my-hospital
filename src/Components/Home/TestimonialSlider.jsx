import React, { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/59/Cuebik_logo.png",
    content: "We chose this SaaS agency to develop our e-learning platform, and it was the best decision we made.",
    name: "Laraka Sunny",
    role: "Bank of America",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "2024-05-02 12:00",
    rating: 5,
  },
  {
    id: 2,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/59/Cuebik_logo.png",
    content: "Their dedication and smart solutions changed the way we operate. Highly professional and supportive team.",
    name: "Reeza Hendricks",
    role: "Bank of America",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    date: "2024-05-02 12:00",
    rating: 5,
  },
  {
    id: 3,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/59/Cuebik_logo.png",
    content: "Another testimonial example here for smooth testing.",
    name: "John Doe",
    role: "Company X",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    date: "2024-06-15 14:30",
    rating: 4,
  },
  {
    id: 4,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/59/Cuebik_logo.png",
    content: "Last testimonial for smooth looping.",
    name: "Jane Smith",
    role: "Company Y",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    date: "2024-07-10 09:20",
    rating: 5,
  },
];

function TestimonialSlider() {
  // Responsive items to show: 1 for mobile (<768px), 2 for tablet and above
  const [itemsToShow, setItemsToShow] = useState(window.innerWidth < 768 ? 1 : 2);
  // currentIndex tracks which slide we are on (slide count based on itemsToShow)
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Handler to update itemsToShow and reset currentIndex on window resize
    const handleResize = () => {
      const newItemsToShow = window.innerWidth < 768 ? 1 : 2;
      setItemsToShow(newItemsToShow);
      setCurrentIndex(0); // reset slide on resize
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(testimonials.length / itemsToShow);

  useEffect(() => {
    // Auto slide every 5 seconds
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalPages]);

  // Handle Prev/Next buttons
  const handlePrev = () => setCurrentIndex(prev => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setCurrentIndex(prev => (prev + 1) % totalPages);

  // Get slice of testimonials for current slide
  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsToShow,
    currentIndex * itemsToShow + itemsToShow
  );

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "50px auto",
        position: "relative",
        padding: "0 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "28px",
          marginBottom: "30px",
          userSelect: "none",
        }}
      >
        What They Say?
      </h2>

      {/* Arrows */}
      <button
        onClick={handlePrev}
        style={{
          ...arrowButtonStyle("left"),
          left: window.innerWidth < 768 ? "10px" : "-48px", // adjust arrows on small screen
        }}
        aria-label="Previous testimonials"
      >
        <span style={arrowIconStyle}>&#10094;</span>
      </button>
      <button
        onClick={handleNext}
        style={{
          ...arrowButtonStyle("right"),
          right: window.innerWidth < 768 ? "10px" : "-48px",
        }}
        aria-label="Next testimonials"
      >
        <span style={arrowIconStyle}>&#10095;</span>
      </button>

      {/* Testimonials container */}
      <div
        style={{
          display: "flex",
          gap: "24px",
          transition: "all 0.5s ease-in-out",
          flexWrap: "nowrap",
          overflow: "hidden",
        }}
      >
        {visibleTestimonials.map((t) => (
          <div
            key={t.id}
            style={{
              flex: `0 0 ${100 / itemsToShow}%`, // dynamic width based on itemsToShow
              background: "#f9fafb",
              borderRadius: "16px",
              padding: "24px",
              boxSizing: "border-box",
              minHeight: "300px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
            }}
          >
            <img
              src={t.companyLogo}
              alt="Company Logo"
              style={{ height: "30px", marginBottom: "16px" }}
            />
            <p
              style={{
                fontSize: window.innerWidth < 768 ? "14px" : "16px",
                color: "#374151",
                flexGrow: 1,
                lineHeight: 1.6,
              }}
            >
              {t.content}
            </p>
            <div style={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
              <img
                src={t.image}
                alt={t.name}
                style={{
                  width: window.innerWidth < 768 ? "40px" : "50px",
                  height: window.innerWidth < 768 ? "40px" : "50px",
                  borderRadius: "50%",
                  marginRight: "14px",
                  objectFit: "cover",
                }}
              />
              <div>
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: window.innerWidth < 768 ? "16px" : "18px",
                    color: "#111827",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: window.innerWidth < 768 ? "12px" : "14px",
                    color: "#6b7280",
                  }}
                >
                  {t.role}
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: "16px",
                fontSize: "13px",
                color: "#9ca3af",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>{t.date}</div>
              <div style={{ color: "#3b82f6", fontSize: window.innerWidth < 768 ? "18px" : "22px" }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < t.rating ? "★" : "☆"}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Arrow button styling (same for both arrows, adjusted position in main component)
const arrowButtonStyle = (side) => ({
  position: "absolute",
  top: "50%",
  [side]: "-48px",
  transform: "translateY(-50%)",
  background: "#4CAF50",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: "48px",
  height: "48px",
  cursor: "pointer",
  zIndex: 10,
  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  outline: "none",
  userSelect: "none",
});

const arrowIconStyle = {
  fontSize: "24px",
  fontWeight: "bold",
  lineHeight: 1,
};

export default TestimonialSlider;
