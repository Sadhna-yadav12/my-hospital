import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Scrollbar from 'smooth-scrollbar';

import TopHeader from './Components/Header/TopHeader';
import MainHeader from './Components/Header/MainHeader';
import Home from './Components/Home/Home.jsx';
import About from './Components/About/About.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Footer from './Components/Footer/Footer.jsx';
import Services from './Components/Services/Services.jsx';
import Department from './Components/Department/DepartmentSection.jsx';

const App = () => {
  const scrollRef = useRef(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollbar = Scrollbar.init(scrollRef.current, {
        damping: 0.07,
        alwaysShowTracks: true,
      });

      scrollbar.addListener(({ offset, limit }) => {
        const percent = (offset.y / limit.y) * 100;
        setScrollPercent(percent);
        setShowButton(offset.y > 200);
      });

      return () => {
        scrollbar.destroy();
      };
    }
  }, []);

  const scrollToTop = () => {
    const scrollbar = Scrollbar.get(scrollRef.current);
    if (scrollbar) {
      scrollbar.scrollTo(0, 0, 800);
    }
  };

  const radius = 24;
  const stroke = 4;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <BrowserRouter>
      <div className="h-screen w-screen overflow-hidden"> {/* Prevent native scrollbar */}
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 bg-white shadow">
          <TopHeader />
          <MainHeader />
        </header>

        {/* Scrollable content */}
        <div
          ref={scrollRef}
          data-scroll-container
          className="h-screen overflow-hidden"  /* Fixed height and hide native overflow */
        >
          <div className="w-full min-h-full overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />}/>
              <Route path="/services" element={<Services />}/>
              <Route path="/department" element={<Department />}/>
            </Routes> 
            <Footer />
          </div>
        </div>

        {/* Scroll to Top Button with Progress */}
        {showButton && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-14 h-14 bg-white rounded-full shadow-lg z-50 flex items-center justify-center group"
          >
            <svg height={radius * 2} width={radius * 2}>
              <circle
                stroke="#ddd"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke="#3b82f6"
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                style={{ transition: 'stroke-dashoffset 0.3s ease' }}
              />
            </svg>
            <span className="absolute text-blue-600 text-lg font-bold group-hover:scale-110 transition">
              ↑
            </span>
          </button>
        )}
      </div>
    </BrowserRouter>
  );
};

export default App;
