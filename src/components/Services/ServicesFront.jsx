import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Services from './Services'

const ServicesFront = () => {
  return (
    <div className='main flex position-relative h-400px w-full bg-red-50'>
      <Routes>
        <Route path="/" element={<Services />} />
      </Routes>
    </div>
  )
}

export default ServicesFront
