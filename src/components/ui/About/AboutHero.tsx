"use client";
import React from 'react';

const AboutHero = () => {
  return (
    <section className="pt-24 pb-16 bg-secondary/30 text-center px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="font-serif text-5xl italic tracking-tight text-foreground">
          Our Story & Vision
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light italic">
          Empowering students through linguistic mastery and academic excellence in an ever-evolving global landscape.
        </p>
        <div className="w-24 h-1 bg-primary/30 mx-auto mt-8 rounded-full" />
      </div>
    </section>
  );
};

export default AboutHero;