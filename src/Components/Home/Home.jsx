import React from 'react'
import HeroSection from './HeroSection'
import AboutSection from './AboutSection'
import TestimonialSlider from './TestimonialSlider'
import OurValues from './OurValues'
import ServicesSection from './ServicesSection'
import WhyChooseUs from './WhyChooseUs'
import FAQSection from './FAQSection'
import AchievementsSection from './AchievementsSection'
import ContactSection from './ContactSection '
import BeforeAfterSection from './BeforeAfterSection'

const Home = () => {
  return (
    <div>
    <HeroSection/>
    <AboutSection/>
    <TestimonialSlider/>
    <OurValues/>
    <ServicesSection/>
    <WhyChooseUs/>
  <FAQSection/>
  <AchievementsSection/>
  <ContactSection/>
  <BeforeAfterSection/>
    </div>
  )
}

export default Home
