import React from 'react'
import Hero from "../home/Hero";
import About from "../home/About";
import Testimonial from "../home/Testimonial";
import Gallery from './Gallery';
import DanceStyles from './DanceStyles';
const Home = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <DanceStyles/>
      <Testimonial/>
      <Gallery/>
    </div>
  )
}

export default Home