import React from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { useApi } from '../hooks/useApi';

const Hero = () => {
  const { data: profile, loading } = useApi('/api/profile');

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-between px-6 lg:px-12 bg-gradient-to-br from-black via-zinc-900 to-black pt-24">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-orange-500/5 rounded-3xl -z-10 blur-3xl"></div>
          <motion.img 
            src={profile?.photoUrl || '/api/placeholder/512/512'} 
            alt={profile?.name} 
            className="w-80 h-96 object-cover rounded-3xl shadow-2xl border-4 border-white/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-orange-600 p-8 rounded-2xl hidden md:block">
            <p className="text-4xl font-black">JH</p>
            <p className="text-xs font-bold tracking-widest opacity-80 uppercase">Jharkhand</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4">The Creator</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Representing the <br /> <span className="italic text-zinc-400">Heart of Jharkhand.</span>
          </h3>
          <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
            <p>{profile?.bio || "Content Creator and Storyteller based in Jharkhand."}</p>
          </div>
          <div className="mt-10 flex items-center gap-4 text-white">
            <MapPin className="text-orange-500" />
            <span className="font-medium">{profile?.location || "Chas, Bokaro Steel City"}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

