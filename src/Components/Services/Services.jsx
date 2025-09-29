import React from 'react'
import ServicesBanner from './ServicesBanner'
import ServiceDepartment from './ServiceDepartment'
import HealthcareSection from './HealthcareSection'
import DoctorSection from './DoctorSection'
const Services = () => {
  return (
    <div>
      <ServicesBanner/>
      <ServiceDepartment/>
      <HealthcareSection/>
      <DoctorSection/>
    </div>
  )
}

export default Services
