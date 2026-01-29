"use client";
import React from 'react';
import { useTranslations } from 'next-intl';

const AboutValues = () => {
  const t = useTranslations('about.values');

  const values = [
    { title: "Academic Excellence", desc: "Upholding the highest standards...", icon: "📜" },
    { title: "Global Connection", desc: "Connecting learners worldwide...", icon: "🌐" },
    { title: "Student-Centered", desc: "Tailoring our pedagogical approach...", icon: "🎓" },
  ];

  return (
    <section className="py-20 bg-background text-center">
      <h2 className="text-3xl font-bold text-foreground mb-12">Our Core Values</h2>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {values.map((v, i) => (
          <div key={i} className="p-8 bg-card border border-border rounded-xl hover:shadow-lg transition-all">
            <div className="text-4xl mb-4">{v.icon}</div>
            <h3 className="text-xl font-bold text-foreground mb-2">{v.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutValues;