import React, { useState, useEffect } from "react";

const stats = [
  { icon: "📋", number: "256+", label: "Satisfied Clients" },
  { icon: "❤️", number: "820+", label: "Project Complete" },
  { icon: "💬", number: "950+", label: "Happy Customers" },
  { icon: "👥", number: "650+", label: "Support Team" },
];

function OurValues() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  // Mobile: 2 boxes per row, desktop: 4 boxes per row
  const boxStyle = {
    display: "flex",
    alignItems: "center",
    margin: isMobile ? "10px 5px" : "10px 15px",
    flexBasis: isMobile ? "calc(50% - 10px)" : "22%",
    maxWidth: isMobile ? "calc(50% - 10px)" : "22%",
    boxSizing: "border-box",
  };

  return (
    <section
      style={{
        backgroundColor: "#001c48",
        padding: "30px 20px",
        color: "#fff",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      {stats.map((stat, idx) => (
        <div key={idx} style={boxStyle}>
          <div
            style={{
              fontSize: "30px",
              marginRight: "12px",
              minWidth: "40px",
              textAlign: "center",
            }}
            aria-label={stat.label + " icon"}
            role="img"
          >
            {stat.icon}
          </div>
          <div>
            <div style={{ fontWeight: "700", fontSize: "22px", lineHeight: 1 }}>
              {stat.number}
            </div>
            <div style={{ fontSize: "14px" }}>{stat.label}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default OurValues;
