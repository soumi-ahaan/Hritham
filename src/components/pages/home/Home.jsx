import React from 'react'
import Hero from "../home/Hero";
import About from "../home/About";
import Testimonial from "../home/Testimonial";
import Gallery from './Gallery';
import DanceStyles from './DanceStyles';
import WhyChooseUs from './WhyChooseUs';
const Home = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <DanceStyles/>
      <WhyChooseUs/>
      <Testimonial/>
      <Gallery/>
    </div>
  )
}

export default Home