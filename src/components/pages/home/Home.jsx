import React from 'react'
import Hero from "../home/Hero";
import About from "../home/About";
import Testimonial from "../home/Testimonial";
import Gallery from './Gallery';
import DanceStyles from './DanceStyles';
import WhyChooseUs from './WhyChooseUs';
import OnlineClasses from './OnlineClasses.jsx';
import FreeTrial from './FreeTrial.jsx';
const Home = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <DanceStyles/>
      <WhyChooseUs/>
      <OnlineClasses/>
      <Testimonial/>
      <FreeTrial/>
      <Gallery/>
    </div>
  )
}

export default Home