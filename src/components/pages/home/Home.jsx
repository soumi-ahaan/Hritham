import React from 'react'
import Hero from "../home/Hero";
import About from "../home/About";
import Testimonial from "../home/Testimonial";
import Gallery from './Gallery';
const Home = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <Testimonial/>
      <Gallery/>
    </div>
  )
}

export default Home