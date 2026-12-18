import React from 'react';
import Hero from "./Hero";
import Introduction from './Introduction';
import Teachers from './Teachers';
import FAQ from './FAQ';
const AboutComponent = () => {
  return (
    <div>
      <Hero />
      <Introduction />
      <Teachers/>
      <FAQ/>
    </div>
  )
}

export default AboutComponent