import { cn } from '@/lib/utils';
import React from 'react';
import { TextGenerateEffect } from './TextGenerateEffect';
import { MagicButton } from './MagicButton';

export function GridBackground() {
  return (
    <div className="absolute top-0 left-0 h-[70vh] w-full flex items-center justify-center bg-black/40">
      <div
        className={cn(
          'absolute inset-0',
          '[background-size:80px_80px]',
          '[background-image:linear-gradient(to_right,#e4e4e7_0.4px,transparent_0.4px),linear-gradient(to_bottom,#e4e4e7_0.4px transparent_0.4px)]',
          'dark:[background-image:linear-gradient(to_right,#262626_0.4px,transparent_0.4px),linear-gradient(to_bottom,#262626_0.4px,transparent_0.4px)]'
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <div className="relative z-10 flex justify-center my-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <h2 className="uppercase tracking-widest text-xs text-center text-blue-200 max-w-80">
            Dynamic Web Design with Next.js
          </h2>

          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Translating Concepts & Crafting Interactive UI into Seamless Digital Experiences"
          />

          <p className="text-slate-200 text-center md:tracking-wider text-sm md:text-lg lg:text-2xl mb-4">
            Hi, I am Costel, a Software Engineer based in Germany.
          </p>

          <a href="#about" className="mt-4">
            <MagicButton title="Show my work" />
          </a>
        </div>
      </div>

      {/* <p className="relative z-20 bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-4xl font-bold text-transparent sm:text-7xl py-8">
        Backgrounds
      </p> */}
    </div>
  );
}
