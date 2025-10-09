import React from 'react';
import { Spotlight } from './ui/Spotlight';
import { GridBackground } from './ui/GridBackground';

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div className="relative flex h-[40rem] w-full overflow-hidden rounded-md bg-black-950/80 antialiased md:items-center md:justify-center">
        <Spotlight className="-top-40 -left-10 md:-top-20 md:-left-32" fill="white" />
        <Spotlight className="top-30 left-80 h-[80vh] w-[80vw]" fill="blue" />
        <GridBackground />
      </div>
    </div>
  );
};

export default Hero;
