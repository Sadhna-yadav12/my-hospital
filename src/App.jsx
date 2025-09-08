import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopHeader from './Components/Header/TopHeader';
import MainHeader from './Components/Header/MainHeader';
import Home from "./Components/Home/Home.jsx";
import Footer from './Components/Footer/Footer.jsx';


const App = () => {
  return (
    <BrowserRouter>
      <div className="scroll-smooth"> {/* Tailwind smooth scroll here */}
       
        <TopHeader />
        <MainHeader />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App;
