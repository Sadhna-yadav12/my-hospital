import React from 'react'
import AboutBanner from './AboutBanner'
import InfoCards from './InfoCards'
import HealthcareSection from './HealthcareSection'
import TopRatedDoctors from './TopRatedDoctors'
import MarqueeSection from './MarqueSection'
import Medical from './Medical'

const about = () => {
  return (
    <div>
      <AboutBanner/>
      <InfoCards/>
      <HealthcareSection/>
      <TopRatedDoctors/>
      <MarqueeSection/>
      <Medical/>
    </div>
  )
}

export default about
