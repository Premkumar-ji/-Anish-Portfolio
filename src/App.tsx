/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Changed to framer-motion as it is the standard package name
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Navigate, 
  Link, 
  useNavigate,
  useLocation
} from 'react-router-dom';
import { 
  Instagram, 
  Youtube, 
  Mail, 
  MessageCircle, 
  ChevronRight, 
  Play, 
  Users, 
  Eye, 
  TrendingUp,
  MapPin,
  Camera,
  Briefcase,
  Send,
  Plus,
  Trash2,
  LogOut,
  LayoutDashboard,
  ExternalLink
} from 'lucide-react';
import SocialMediaLinks from './components/SocialMediaLinks';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('adminToken'));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const checkAuth = () => setIsLoggedIn(!!localStorage.getItem('adminToken'));
    window.addEventListener('storage', checkAuth);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || isAdminPage ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tighter text-white">
          ANISH <span className="text-orange-500">KUMAR</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium text-white/80 uppercase tracking-widest">
          {!isAdminPage ? (
            ['Home', 'About', 'Work', 'Gallery', 'Services', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-orange-500 transition-colors">
                {item}
              </a>
            ))
          ) : (
            <Link to="/" className="hover:text-orange-500 transition-colors">Back to Site</Link>
          )}
          {isLoggedIn && !isAdminPage && (
            <Link to="/admin" className="text-orange-500 hover:text-orange-400 transition-colors flex items-center gap-1">
              <LayoutDashboard size={16} /> Admin
            </Link>
          )}
        </div>
        <SocialMediaLinks />
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop" 
          alt="Bokaro Sunset Vibe" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-orange-500 font-mono text-sm tracking-[0.3em] uppercase mb-4"
        >
          Bokaro's Finest Storyteller
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6"
        >
          ANISH KUMAR <br /> <span className="text-transparent border-t-2 border-b-2 border-white/20 px-4">BARNAWAL</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <a href="#work" className="px-8 py-4 bg-orange-600 text-white font-bold rounded-full hover:bg-orange-700 transition-all flex items-center gap-2 group">
            WATCH MY WORK <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-full hover:bg-white/20 transition-all">
            COLLABORATE
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};

const About = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch('/api/profile');
        const data = await response.json();
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <section id="about" className="py-24 bg-zinc-950 text-white overflow-hidden flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </section>
    );
  }

  return (
    <section id="about" className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden border-2 border-orange-500/30">
            <img 
              src={profile?.photoUrl || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop"} 
              alt={profile?.name || "Anish Kumar Barnawal"} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-orange-600 p-8 rounded-2xl hidden md:block">
            <p className="text-4xl font-black">JH</p>
            <p className="text-xs font-bold tracking-widest opacity-80 uppercase">Jharkhand</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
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

const FeaturedWork = () => {
  const [works, setWorks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const response = await fetch('/api/works');
        const data = await response.json();
        setWorks(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching works:", error);
        setWorks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchWorks();
  }, []);

  const limit = showMore ? works.length : (isMobile ? 3 : 6);
  const visibleWorks = works.slice(0, limit);

  if (loading) {
    return (
      <section id="work" className="py-24 bg-black text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </section>
    );
  }

  return (
    <section id="work" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4">Featured Work</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Top Creations</h3>
          </div>
          <a href="#" className="text-zinc-500 hover:text-white transition-colors flex items-center gap-2 uppercase text-sm font-bold tracking-widest">
            View All Content <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visibleWorks.map((work, idx) => (
              <motion.div 
                key={work._id || idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: idx * 0.1 }}
                layout
                className={`group relative overflow-hidden rounded-2xl bg-zinc-900 ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={work.img} 
                    alt={work.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-black/20 to-transparent">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{work.type}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-6">{work.title}</h4>
                  <div className="flex items-center gap-4">
                    <a 
                      href={work.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full flex items-center gap-2 hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <Play size={14} fill="currentColor" /> WATCH NOW
                    </a>
                    <span className="text-xs text-white/70 flex items-center gap-1 bg-black/40 backdrop-blur px-3 py-1 rounded-full"><Eye size={12} /> {work.views}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {works.length > limit && (
            <div className="col-span-full flex justify-center mt-12">
              <motion.button
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                className="px-12 py-4 bg-orange-600 text-white font-bold rounded-full hover:bg-orange-700 transition-all shadow-xl hover:shadow-orange-500/25 flex items-center gap-2 uppercase tracking-wider text-sm"
                onClick={() => setShowMore(!showMore)}
              >
                {showMore ? 'Show Less' : 'Show More'}
                <ChevronRight size={18} className={`transition-transform ${showMore ? 'rotate-180' : ''}`} />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const CityGallery = () => {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch('/api/gallery');
        const data = await response.json();
        setImages(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching gallery:', error);
        setImages([]);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const limit = showMore ? images.length : (isMobile ? 3 : 6);
  const visibleImages = images.slice(0, limit);

  if (loading) {
    return (
      <section id="gallery" className="py-24 bg-zinc-950 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-24 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4">City Gallery</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Beauty of Chas & Bokaro</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visibleImages.map((image, idx) => (
              <motion.div 
                key={image._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                layout
                className="relative group overflow-hidden rounded-2xl"
              >
                <img 
                  src={image.img} 
                  alt={image.title} 
                  className="w-full h-64 object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-500 group-hover:brightness-100 group-hover:contrast-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-transparent/0 transition-all duration-500 pointer-events-none" />
                <div className="absolute inset-0 flex items-end p-6 group-hover:opacity-0 transition-all duration-500 pointer-events-none">
                  <h4 className="text-xl font-bold text-white drop-shadow-2xl">{image.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {images.length > limit && (
            <div className="col-span-full flex justify-center mt-12">
              <motion.button
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                className="px-12 py-4 bg-orange-600 text-white font-bold rounded-full hover:bg-orange-700 transition-all shadow-xl hover:shadow-orange-500/25 flex items-center gap-2 uppercase tracking-wider text-sm"
                onClick={() => setShowMore(!showMore)}
              >
                {showMore ? 'Show Less' : 'Show More'}
                <ChevronRight size={18} className={`transition-transform ${showMore ? 'rotate-180' : ''}`} />
              </motion.button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "UGC Content", desc: "Authentic user-generated content for your brand that resonates with the local audience.", icon: <Camera size={32} /> },
    { title: "Local Brand Promotion", desc: "Strategic visibility for businesses in Bokaro and Chas through creative storytelling.", icon: <TrendingUp size={32} /> },
    { title: "Event Coverage", desc: "Cinematic documentation of corporate events, launches, and cultural festivals.", icon: <Briefcase size={32} /> },
  ];

  return (
    <section id="services" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4">Services & Collabs</h2>
            <h3 className="text-4xl font-bold mb-6">Let's Build Something Great</h3>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              I help brands connect with the heart of Jharkhand through high-quality visual content and authentic storytelling.
            </p>
            <div className="p-6 bg-zinc-900 rounded-2xl border border-white/5">
              <p className="text-sm font-bold text-white mb-2 uppercase tracking-widest">Available For</p>
              <ul className="space-y-2 text-zinc-400 text-sm">
                <li>• Brand Ambassadorship</li>
                <li>• Social Media Management</li>
                <li>• Video Editing Services</li>
                <li>• Influencer Marketing</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 bg-zinc-900 rounded-3xl border border-white/5 hover:border-orange-500/50 transition-all"
              >
                <div className="text-orange-500 mb-6">{service.icon}</div>
                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                <p className="text-zinc-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Total Views", value: "2.5M+", icon: <Eye size={24} /> },
    { label: "Followers", value: "50K+", icon: <Users size={24} /> },
    { label: "Engagement Rate", value: "12%", icon: <TrendingUp size={24} /> },
  ];

  return (
    <section className="py-20 bg-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-center mb-4 opacity-60">{stat.icon}</div>
              <p className="text-6xl font-black mb-2">{stat.value}</p>
              <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: 'Message sent! Anish will get back to you soon.' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to connect to server.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4">Contact</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">Ready to Start a <br /> Conversation?</h3>
          <p className="text-zinc-400 mb-12 text-lg leading-relaxed">
            Whether it's a brand collaboration, a local event, or just a quick hello, I'm always open to new opportunities. Let's represent Jharkhand together.
          </p>
          
          <div className="space-y-8">
            <a href="mailto:kumarbarnwalanish@gmail.com" className="flex items-center gap-6 group hover:no-underline">
              <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Email Me</p>
                <p className="text-xl font-medium hover:underline">kumarbarnwalanish@gmail.com</p>
              </div>
            </a>
            <a href="tel:+917257816311" className="flex items-center gap-6 group hover:no-underline">
              <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-green-600 transition-colors">
                <MessageCircle size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">WhatsApp</p>
                <p className="text-xl font-medium hover:underline">+91 7257816311</p>
              </div>
            </a>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 bg-zinc-900 rounded-3xl border border-white/5">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                  placeholder="John Doe" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                  placeholder="john@example.com" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Subject</label>
              <input 
                type="text" 
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                placeholder="Collaboration Inquiry" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Message</label>
              <textarea 
                rows={4} 
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors resize-none" 
                placeholder="Tell me about your project..." 
              />
            </div>
            
            {status.type && (
              <div className={`p-4 rounded-xl text-sm font-bold ${status.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                {status.message}
              </div>
            )}

            <button 
              disabled={isSubmitting}
              className="w-full py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'} <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <p className="text-xl font-bold tracking-tighter mb-2">ANISH <span className="text-orange-500">KUMAR</span></p>
          <p className="text-xs text-zinc-500 uppercase tracking-widest">© 2026 Jharkhand Creator Portfolio. All Rights Reserved.</p>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Youtube size={20} /></a>
          <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

// --- Admin Components ---

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();
      if (data.success) {
        localStorage.setItem('adminToken', data.token);
        window.dispatchEvent(new Event('storage'));
        navigate('/admin');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 bg-zinc-900 rounded-3xl border border-white/10"
      >
        <h2 className="text-3xl font-black text-white mb-2">Admin Login</h2>
        <p className="text-zinc-500 text-sm mb-8 uppercase tracking-widest">Enter password to manage content</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" 
              placeholder="••••••••" 
            />
          </div>
          
          {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
          
          <button 
            disabled={loading}
            className="w-full py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all disabled:opacity-50"
          >
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('works');
  const [works, setWorks] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [isAddingWork, setIsAddingWork] = useState(false);
  const [isAddingGallery, setIsAddingGallery] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingWorkId, setEditingWorkId] = useState(null);
  const [editWork, setEditWork] = useState({ title: '', type: 'Reel', views: '0', img: '', videoUrl: '' });
  const [newWork, setNewWork] = useState({ title: '', type: 'Reel', views: '0', img: '', videoUrl: '' });
  const [newGallery, setNewGallery] = useState({ title: 'New Image', img: '' });
  const [editProfile, setEditProfile] = useState({ photoUrl: '', name: '', bio: '', location: '', socialLinks: { facebook: '', instagram: '', youtube: '', linkedin: '' } });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [worksRes, galleryRes, profileRes, contactsRes] = await Promise.all([
          fetch('/api/works'),
          fetch('/api/gallery'),
          fetch('/api/profile'),
          fetch('/api/contacts')
        ]);
        setWorks(await worksRes.json());
        setGallery(await galleryRes.json());
        setContacts(await contactsRes.json());
        setProfile(await profileRes.json());
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.dispatchEvent(new Event('storage'));
    navigate('/');
  };

  const handleAddWork = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch('/api/works', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newWork),
      });

      if (response.ok) {
        setIsAddingWork(false);
        setNewWork({ title: '', type: 'Reel', views: '0', img: '', videoUrl: '' });
        const worksRes = await fetch('/api/works');
        setWorks(await worksRes.json());
      }
    } catch (error) {
      console.error("Error adding work:", error);
    }
  };

  const handleEditWork = (work) => {
    setEditWork(work);
    setEditingWorkId(work._id);
  };

  const handleUpdateWork = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    try {
      const response = await fetch(`/api/works/${editingWorkId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editWork),
      });
      if (response.ok) {
        setEditingWorkId(null);
        const worksRes = await fetch('/api/works');
        setWorks(await worksRes.json());
      }
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  const handleDeleteWork = async (id: string) => {
    if (!confirm('Delete this work?')) return;
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`/api/works/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const worksRes = await fetch('/api/works');
        setWorks(await worksRes.json());
      }
    } catch (error) {
      console.error("Error deleting work:", error);
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newGallery),
      });

      if (response.ok) {
        setIsAddingGallery(false);
        setNewGallery({ title: 'New Image', img: '' });
        const galleryRes = await fetch('/api/gallery');
        setGallery(await galleryRes.json());
      }
    } catch (error) {
      console.error("Error adding gallery:", error);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!confirm('Delete this image?')) return;
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch(`/api/gallery/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const galleryRes = await fetch('/api/gallery');
        setGallery(await galleryRes.json());
      }
    } catch (error) {
      console.error("Error deleting gallery:", error);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editProfile),
      });

      if (response.ok) {
        setEditingProfile(false);
        const profileRes = await fetch('/api/profile');
        setProfile(await profileRes.json());
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  const handleDeleteContact = async (id) => {
    const token = localStorage.getItem('adminToken');
    if (!confirm('Delete this contact?')) return;
    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        setContacts(contacts.filter(c => c._id !== id));
      } else {
        alert('Delete failed');
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert('Delete failed');
    }
  };

  const handleEditProfile = () => {
    setEditProfile({
      ...profile,
      photoUrl: profile.photoUrl || '',
      name: profile.name || '',
      bio: profile.bio || '',
      location: profile.location || '',
      socialLinks: profile.socialLinks || { facebook: '', instagram: '', youtube: '', linkedin: '' }
    });
    setEditingProfile(true);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black mb-2">Admin Dashboard</h1>
            <p className="text-zinc-500 uppercase tracking-widest text-sm">
              {activeTab === 'works' ? 'Manage Featured Works' : 
               activeTab === 'gallery' ? 'Manage City Gallery' : 
               'Edit Profile'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex bg-zinc-800 rounded-xl p-1">
{['works', 'gallery', 'profile', 'contacts'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                    activeTab === tab 
                      ? 'bg-orange-600 text-white shadow-lg' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            <button 
              onClick={handleLogout}
              className="px-6 py-3 bg-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-700 transition-all flex items-center gap-2"
            >
              <LogOut size={18} /> LOGOUT
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <>
            {activeTab === 'works' && (
              <div>
                <div className="flex flex-wrap gap-4 mb-12 items-center">
                  <button 
                    onClick={() => setIsAddingWork(!isAddingWork)}
                    className="px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all flex items-center gap-2"
                  >
                    <Plus size={18} /> {isAddingWork ? 'CANCEL' : 'ADD NEW WORK'}
                  </button>
                  {editingWorkId && (
                    <button 
                      onClick={() => { setEditingWorkId(null); }}
                      className="px-6 py-3 bg-zinc-700 text-white font-bold rounded-xl hover:bg-zinc-600 transition-all flex items-center gap-2"
                    >
                      CANCEL EDIT
                    </button>
                  )}
                </div>
                <AnimatePresence>
                  {(isAddingWork || editingWorkId) && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-12 overflow-hidden"
                    >
                      <form onSubmit={editingWorkId ? handleUpdateWork : handleAddWork} className="p-8 bg-zinc-900 rounded-3xl border border-orange-500/30 grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Video Title</label>
                          <input 
                            type="text" required
                            value={editingWorkId ? editWork.title : newWork.title}
                            onChange={(e) => editingWorkId ? setEditWork({...editWork, title: e.target.value}) : setNewWork({...newWork, title: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="e.g. Bokaro Sunset Cinematic" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Content Type</label>
                          <select 
                            value={editingWorkId ? editWork.type : newWork.type}
                            onChange={(e) => editingWorkId ? setEditWork({...editWork, type: e.target.value}) : setNewWork({...newWork, type: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                          >
                            <option value="Reel">Reel</option>
                            <option value="Vlog">Vlog</option>
                            <option value="Cinematic">Cinematic</option>
                            <option value="Short">Short</option>
                            <option value="Food">Food</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Views</label>
                          <input 
                            type="text" required
                            value={editingWorkId ? editWork.views : newWork.views}
                            onChange={(e) => editingWorkId ? setEditWork({...editWork, views: e.target.value}) : setNewWork({...newWork, views: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="150K" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Thumbnail URL</label>
                          <input 
                            type="url" required
                            value={editingWorkId ? editWork.img : newWork.img}
                            onChange={(e) => editingWorkId ? setEditWork({...editWork, img: e.target.value}) : setNewWork({...newWork, img: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="https://images.unsplash.com/..." 
                          />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Video URL</label>
                          <input 
                            type="url" required
                            value={editingWorkId ? editWork.videoUrl : newWork.videoUrl}
                            onChange={(e) => editingWorkId ? setEditWork({...editWork, videoUrl: e.target.value}) : setNewWork({...newWork, videoUrl: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="https://youtube.com/..." 
                          />
                        </div>
                        <div className="md:col-span-2 flex gap-4">
                          <button type="submit" className="flex-1 py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all">
                            {editingWorkId ? 'UPDATE WORK' : 'SAVE NEW WORK'}
                          </button>
                          <button 
                            type="button"
                            onClick={() => { 
                              if (editingWorkId) setEditingWorkId(null);
                              else setIsAddingWork(false); 
                              setNewWork({ title: '', type: 'Reel', views: '0', img: '', videoUrl: '' });
                            }}
                            className="flex-1 py-4 bg-zinc-700 text-white font-bold rounded-xl hover:bg-zinc-600 transition-all"
                          >
                            CANCEL
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {works.map((work) => (
                    <div key={work._id} className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 group">
                      <div className="aspect-video relative">
                        <img 
                          src={work.img} 
                          alt={work.title} 
                          className="w-full h-full object-cover opacity-60"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 right-4 flex flex-col gap-2">
                          <button 
                            onClick={() => handleEditWork(work)}
                            className="p-2 bg-blue-600/80 hover:bg-blue-600 text-white rounded-lg transition-all"
                            title="Edit Work"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => handleDeleteWork(work._id)}
                            className="p-2 bg-red-600/80 hover:bg-red-600 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                          <a 
                            href={work.videoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 bg-white/20 hover:bg-white/40 rounded-lg transition-colors"
                          >
                            <ExternalLink size={16} />
                          </a>
                        </div>
                      </div>
                      <div className="p-6">
                  <div className="absolute flex justify-between items-bottom mb-2">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{work.type}</span>
                  </div>
                        <div className="mb-2">
                          <span className="block text-xs font-bold text-orange-500 uppercase tracking-widest">{work.type}</span>
                          <h4 className="text-lg font-bold leading-tight">{work.title}</h4>
                        </div>
                      </div>  
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'gallery' && (
              <div>
                <div className="flex gap-4 mb-8">
                  <button 
                    onClick={() => setIsAddingGallery(!isAddingGallery)}
                    className="px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all flex items-center gap-2"
                  >
                    <Plus size={18} /> {isAddingGallery ? 'CANCEL' : 'ADD IMAGE'}
                  </button>
                </div>
                <AnimatePresence>
                  {isAddingGallery && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-12 overflow-hidden"
                    >
                      <form onSubmit={handleAddGallery} className="p-8 bg-zinc-900 rounded-3xl border border-orange-500/30 grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Image Title</label>
                          <input 
                            type="text" 
                            value={newGallery.title}
                            onChange={(e) => setNewGallery({...newGallery, title: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="Chas Market" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Image URL</label>
                          <input 
                            type="url" required
                            value={newGallery.img}
                            onChange={(e) => setNewGallery({...newGallery, img: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="https://images.unsplash.com/..." 
                          />
                        </div>
                        <div className="md:col-span-2">
                          <button type="submit" className="w-full py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all">
                            ADD TO GALLERY
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {gallery.map((image) => (
                    <div key={image._id} className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 group">
                      <div className="aspect-video relative">
                        <img 
                          src={image.img} 
                          alt={image.title} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 right-4 flex gap-2">
                          <button 
                            onClick={() => handleDeleteGallery(image._id)}
                            className="p-2 bg-red-600/80 hover:bg-red-600 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="text-lg font-bold">{image.title}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <div className="flex gap-4 mb-8">
                  <button 
                    onClick={handleEditProfile}
                    className="px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all flex items-center gap-2"
                  >
                    <Plus size={18} /> EDIT PROFILE
                  </button>
                </div>
{editingProfile ? (
                  <form onSubmit={handleUpdateProfile} className="p-8 bg-zinc-900 rounded-3xl border border-orange-500/30 space-y-6 max-h-[80vh] overflow-y-auto">
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Profile Photo URL</label>
                          <input 
                            type="url" 
                            value={editProfile.photoUrl}
                            onChange={(e) => setEditProfile({...editProfile, photoUrl: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="https://images.unsplash.com/..." 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Name</label>
                          <input 
                            type="text" 
                            value={editProfile.name}
                            onChange={(e) => setEditProfile({...editProfile, name: e.target.value})}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                            placeholder="Anish Kumar Barnawal" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Location</label>
                        <input 
                          type="text" 
                          value={editProfile.location}
                          onChange={(e) => setEditProfile({...editProfile, location: e.target.value})}
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                          placeholder="Chas, Bokaro" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Bio</label>
                        <textarea 
                          rows={4}
                          value={editProfile.bio}
                          onChange={(e) => setEditProfile({...editProfile, bio: e.target.value})}
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors resize-none" 
                          placeholder="Your bio..." 
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Social Media Links</label>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-xs text-zinc-400">Instagram</label>
                            <input 
                              type="url" 
                              value={editProfile.socialLinks?.instagram || ''}
                              onChange={(e) => setEditProfile({
                                ...editProfile, 
                                socialLinks: {
                                  ...editProfile.socialLinks,
                                  instagram: e.target.value
                                }
                              })}
                              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                              placeholder="https://instagram.com/anish" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs text-zinc-400">YouTube</label>
                            <input 
                              type="url" 
                              value={editProfile.socialLinks?.youtube || ''}
                              onChange={(e) => setEditProfile({
                                ...editProfile, 
                                socialLinks: {
                                  ...editProfile.socialLinks,
                                  youtube: e.target.value
                                }
                              })}
                              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                              placeholder="https://youtube.com/@anish" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs text-zinc-400">Facebook</label>
                            <input 
                              type="url" 
                              value={editProfile.socialLinks?.facebook || ''}
                              onChange={(e) => setEditProfile({
                                ...editProfile, 
                                socialLinks: {
                                  ...editProfile.socialLinks,
                                  facebook: e.target.value
                                }
                              })}
                              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                              placeholder="https://facebook.com/anish" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs text-zinc-400">LinkedIn</label>
                            <input 
                              type="url" 
                              value={editProfile.socialLinks?.linkedin || ''}
                              onChange={(e) => setEditProfile({
                                ...editProfile, 
                                socialLinks: {
                                  ...editProfile.socialLinks,
                                  linkedin: e.target.value
                                }
                              })}
                              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" 
                              placeholder="https://linkedin.com/in/anish" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="flex-1 py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all">
                        SAVE PROFILE
                      </button>
                      <button 
                        type="button"
                        onClick={() => setEditingProfile(false)}
                        className="flex-1 py-4 bg-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-700 transition-all"
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-8 bg-zinc-900 rounded-3xl border border-white/5 space-y-6">
                    <div className="aspect-[4/5] w-64 mx-auto rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-2xl">
                      <img 
                        src={profile.photoUrl} 
                        alt={profile.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-center space-y-4">
                      <h2 className="text-3xl font-black">{profile.name}</h2>
                      <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">{profile.bio}</p>
                      <div className="flex items-center justify-center gap-4 text-white">
                        <MapPin className="text-orange-500" size={20} />
                        <span className="font-medium">{profile.location}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Contact Messages ({contacts.length})</h2>
                </div>
                {contacts.length === 0 ? (
                  <div className="text-center py-20 bg-zinc-900/50 rounded-3xl border border-dashed border-zinc-700">
                    <MessageCircle className="mx-auto h-16 w-16 text-zinc-600 mb-4" />
                    <h3 className="text-xl font-bold text-zinc-400 mb-2">No contacts yet</h3>
                    <p className="text-zinc-500">Contact form submissions will appear here.</p>
                  </div>
                ) : (
                  <div className="grid gap-4 max-h-[70vh] overflow-y-auto">
                    {contacts.map((contact) => (
                      <motion.div
                        key={contact._id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-zinc-900/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 group transition-all"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-bold text-lg line-clamp-1">{contact.subject}</h4>
                            <p className="text-orange-500 font-semibold">{contact.name}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteContact(contact._id)}
                            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-all opacity-0 group-hover:opacity-100 ml-4"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <div className="text-sm space-y-1 mb-4 text-zinc-400">
                          <p><span className="font-medium text-white">Email:</span> {contact.email}</p>
                          <p><span className="font-medium text-white">Date:</span> {new Date(contact.createdAt).toLocaleString()}</p>
                        </div>
                        <p className="text-zinc-300 leading-relaxed line-clamp-3">{contact.message}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

const HomePage = () => (
  <>
    <Hero />
    <About />
    <FeaturedWork />
    <CityGallery />
    <Services />
    <Stats />
    <Contact />
  </>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black font-sans selection:bg-orange-500 selection:text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}