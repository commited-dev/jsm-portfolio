import React from 'react';
import { Spotlight } from './ui/Spotlight';
import { GridBackground } from './ui/GridBackground';

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div className="relative flex h-[40rem] w-full overflow-hidden rounded-md bg-black-950/80 antialiased md:items-center md:justify-center">
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="white" />
        <GridBackground />
      </div>
    </div>
  );
};

export default Hero;
