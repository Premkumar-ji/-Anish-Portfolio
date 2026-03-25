import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4">About</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Jharkhand Creator</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-3xl font-bold mb-6">Local Storyteller. Global Reach.</h4>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              From the streets of Chas to screens worldwide, I capture Jharkhand&apos;s soul through cinematic storytelling. 
              2.5M+ views and growing. Authentic. Relatable. Unforgettable.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-6 bg-zinc-900 rounded-2xl">
                <p className="text-3xl font-black text-orange-500">2.5M+</p>
                <p className="text-sm text-zinc-500 uppercase tracking-widest">Views</p>
              </div>
              <div className="text-center p-6 bg-zinc-900 rounded-2xl">
                <p className="text-3xl font-black text-orange-500">50K+</p>
                <p className="text-sm text-zinc-500 uppercase tracking-widest">Followers</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="p-8 bg-zinc-900 rounded-3xl border border-white/5">
              <h5 className="font-bold text-xl mb-4">Bokaro Born</h5>
              <p className="text-zinc-400">Steel City roots, creator dreams. Chas native bringing local flavor to global screens.</p>
            </div>
            <div className="p-8 bg-zinc-900 rounded-3xl border border-white/5">
              <h5 className="font-bold text-xl mb-4">UGC Specialist</h5>
              <p className="text-zinc-400">User-generated content that converts. Reels, vlogs, cinematic stories for Jharkhand brands.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

