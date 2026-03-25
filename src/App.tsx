/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  User, 
  ArrowRight, 
  Sparkles, 
  Diamond, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Twitter,
  Menu,
  X
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: '#' },
    { name: 'Bridal Services', href: '#', active: true },
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-6",
      isScrolled ? "bg-white/80 backdrop-blur-xl editorial-shadow py-4" : "bg-transparent"
    )}>
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
        <div className="text-xl md:text-2xl font-headline tracking-tighter text-on-surface">
          Havens Bridal Services
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "font-headline text-[0.7rem] uppercase tracking-[0.2em] transition-all duration-300",
                link.active 
                  ? "text-primary border-b border-primary/40 pb-1" 
                  : "text-tertiary hover:text-primary"
              )}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button className="text-primary hover:opacity-70 transition-opacity">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
          <button className="text-primary hover:opacity-70 transition-opacity">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white glass-panel p-8 flex flex-col gap-6 md:hidden editorial-shadow"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "font-headline text-lg tracking-wide",
                  link.active ? "text-primary" : "text-tertiary"
                )}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 md:pt-48 pb-20 px-6 md:px-12 max-w-screen-2xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 relative z-10"
        >
          <span className="block font-label text-[0.7rem] uppercase tracking-[0.3em] text-tertiary mb-6">
            Exquisite Artistry
          </span>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-on-surface leading-[1.1] mb-8">
            Elevating Your <span className="italic font-normal">I Do</span> Moment
          </h1>
          <p className="text-lg text-tertiary max-w-md leading-relaxed mb-10 font-light">
            A curated journey from the first consultation to the final lace adjustment. We specialize in creating a seamless, luxury experience for the modern bride.
          </p>
          <motion.button 
            whileHover={{ y: -4 }}
            className="px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-white font-label text-[0.7rem] uppercase tracking-[0.2em] rounded-sm editorial-shadow transition-all"
          >
            Reserve Your Date
          </motion.button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-7 relative"
        >
          <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-2xl">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVmp4dOEWv0ane5NEA8EajxMc73ZuBGBMTk9RuZJepqMiay0H1V657iluLbINcb-mzeb6AvWFbRK-uQtencrKaOqzplIUJRU_SCZawhnY4jPOKEaUboug9yCIceQ9CTs2HyK5t9zGCQ-PUYrrsLdYzsGfEED0cETykMkfoyfQcWz8kU2g_HSp4A87Ft19M5jAsmY9ID8OS2G382I01xFV_XlxMKCnYIQ8A0OPS56R_6sE4GjugU1Gq-C2jfhGYg6LPYJJHEbikmTmS" 
              alt="Bridal gown adjustment"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Overlapping Quote Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -bottom-10 -left-6 md:-left-12 glass-panel p-8 md:p-10 rounded-2xl editorial-shadow max-w-[280px] md:max-w-xs hidden sm:block"
          >
            <p className="font-headline italic text-xl md:text-2xl text-primary mb-4 leading-snug">
              "True elegance is simplicity."
            </p>
            <p className="font-label text-[0.6rem] uppercase tracking-[0.2em] text-tertiary">
              — Havens Philosophy
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section className="py-32 px-6 md:px-12 max-w-screen-2xl mx-auto">
      <div className="text-center mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-headline text-4xl md:text-5xl mb-6"
        >
          Our Bespoke Services
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          className="h-[1px] bg-primary-container mx-auto"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
        {/* Large Feature Card: Custom Gown */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 md:row-span-2 bg-surface-container-low rounded-2xl overflow-hidden group flex flex-col"
        >
          <div className="relative flex-grow overflow-hidden aspect-[4/3] md:aspect-auto">
            <img 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMBIrHDQtE0816hxrcHj8glUsR4otJmO1P-tqLqq_DaJbHTaDOsjI0-ouENa6Q-gLD1uGQ_XUwNYbhJMJdMW9iclSN2pfhtcpDboFsKU4zwdyfKl3wSG9sBYQiOangqXUIkaSXRJ5_HhAKn3plBABTfLB2Oc2xQXQ0JKELTsa5qYPlqYEb2Vja8AGgDXq3g96p-FN2eBX0gv6h4dfuBlKu9Ye8zy2-5XerCvSI90Tzygi_bA60rtVHOd-LojAs7_P4MC2rnlNhp7hx" 
              alt="Custom Gown Design"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 glass-panel px-5 py-2 rounded-full">
              <span className="font-label text-[0.6rem] uppercase tracking-[0.2em] text-primary font-semibold">
                Signature Service
              </span>
            </div>
          </div>
          <div className="p-8 md:p-12">
            <h3 className="font-headline text-2xl md:text-3xl mb-4">Custom Gown Design</h3>
            <p className="text-tertiary mb-8 leading-relaxed font-light">
              A collaborative journey to create a unique masterpiece that reflects your personal heritage and modern aesthetic.
            </p>
            <a href="#" className="inline-flex items-center gap-2 font-label text-[0.7rem] uppercase tracking-[0.2em] text-primary border-b border-primary/20 pb-1 hover:border-primary transition-all">
              Discover Craftsmanship
            </a>
          </div>
        </motion.div>

        {/* Medium Card: Consultation */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-lowest p-8 md:p-10 rounded-2xl editorial-shadow flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-8">
              <Sparkles className="text-primary-container" size={24} strokeWidth={1.5} />
            </div>
            <h3 className="font-headline text-xl md:text-2xl mb-4">Wedding Consultation</h3>
            <p className="text-sm text-tertiary leading-relaxed font-light">
              Strategic aesthetic planning and mood board creation for your entire bridal look.
            </p>
          </div>
          <div className="flex justify-end mt-8">
            <motion.div 
              whileHover={{ x: 5 }}
              className="text-outline-variant group-hover:text-primary transition-colors"
            >
              <ArrowRight size={20} />
            </motion.div>
          </div>
        </motion.div>

        {/* Medium Card: Styling */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-secondary-container p-8 md:p-10 rounded-2xl flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-8">
              <Diamond className="text-secondary" size={24} strokeWidth={1.5} />
            </div>
            <h3 className="font-headline text-xl md:text-2xl mb-4 text-on-surface">Bridal Styling</h3>
            <p className="text-sm text-secondary leading-relaxed font-light">
              Expert curation of accessories, veils, and jewelry to complete your ensemble.
            </p>
          </div>
          <div className="flex justify-end mt-8">
            <motion.div 
              whileHover={{ x: 5 }}
              className="text-secondary/60 group-hover:text-secondary transition-colors"
            >
              <ArrowRight size={20} />
            </motion.div>
          </div>
        </motion.div>

        {/* Wide Card: Makeup & Dressing */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-2 bg-surface-container-high p-8 md:p-12 rounded-2xl flex flex-col md:flex-row gap-10 items-center"
        >
          <div className="flex-grow">
            <h3 className="font-headline text-2xl md:text-3xl mb-4">Makeup & Dressing Assistance</h3>
            <p className="text-tertiary text-sm mb-8 leading-relaxed font-light">
              On-site support to ensure you look flawless and feel serene from the moment you step into your gown until the reception.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-primary" size={16} />
                <span className="text-[0.65rem] font-label uppercase tracking-[0.2em] text-tertiary">On-location</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-primary" size={16} />
                <span className="text-[0.65rem] font-label uppercase tracking-[0.2em] text-tertiary">Full Day Support</span>
              </div>
            </div>
          </div>
          <div className="w-32 md:w-48 aspect-square rounded-full overflow-hidden border-[6px] border-white editorial-shadow shrink-0">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbBHN6Z1rJVwj6dkgaQRW9TsZhzGgbHpqrVjR44IgpgHvB0mYHXDm3HyuFFSMv9Fa-Lg0000gU1Z4blE143jI_apcbgEDQK450Y1UtHMfw20_JnOZi0e8PvxhPGytmZUQX-TSCk4h25mf0v6-Nadh8h5x7wgTEKktwnwbvICIw1P69h4K4yfwTDOAiwx2SWwS2z9wls201SMI-in9yTcyPsJYAR1XVBSBuhSOl5dc2KTuoQKeBLHcgG3gej-s-UCgm0sXNLjBiep_s" 
              alt="Makeup artist"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Booking = () => {
  return (
    <section className="py-20 px-6 md:px-12 max-w-screen-2xl mx-auto" id="booking">
      <div className="bg-surface-container-low rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 editorial-shadow">
        <div className="p-10 md:p-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-headline text-4xl md:text-5xl mb-6 text-on-surface">Secure Your Experience</h2>
            <p className="text-tertiary mb-12 font-light leading-relaxed">
              Please select your preferred date and provide details about your wedding vision. Our concierge will contact you within 24 hours.
            </p>
          </motion.div>

          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="relative group">
                <label className="block font-label text-[0.65rem] uppercase tracking-[0.2em] text-tertiary mb-2 group-focus-within:text-primary transition-colors">
                  Preferred Date
                </label>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-sm outline-none"
                />
              </div>
              <div className="relative group">
                <label className="block font-label text-[0.65rem] uppercase tracking-[0.2em] text-tertiary mb-2 group-focus-within:text-primary transition-colors">
                  Full Name
                </label>
                <input 
                  type="text" 
                  placeholder="Gemma Havens"
                  className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-sm outline-none placeholder:text-outline-variant/50"
                />
              </div>
            </div>

            <div className="relative group">
              <label className="block font-label text-[0.65rem] uppercase tracking-[0.2em] text-tertiary mb-2 group-focus-within:text-primary transition-colors">
                Email Address
              </label>
              <input 
                type="email" 
                placeholder="gemma@havens.com"
                className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-sm outline-none placeholder:text-outline-variant/50"
              />
            </div>

            <div className="relative group">
              <label className="block font-label text-[0.65rem] uppercase tracking-[0.2em] text-tertiary mb-2 group-focus-within:text-primary transition-colors">
                Service of Interest
              </label>
              <select className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-sm outline-none appearance-none cursor-pointer">
                <option>Custom Gown Design</option>
                <option>Bridal Styling</option>
                <option>Wedding Consultation</option>
                <option>Makeup & Dressing Assistance</option>
              </select>
            </div>

            <div className="relative group">
              <label className="block font-label text-[0.65rem] uppercase tracking-[0.2em] text-tertiary mb-2 group-focus-within:text-primary transition-colors">
                Your Wedding Vision
              </label>
              <textarea 
                placeholder="Tell us about your dream aesthetic..."
                rows={3}
                className="w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-sm outline-none placeholder:text-outline-variant/50 resize-none"
              />
            </div>

            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-5 bg-primary text-white font-label text-[0.7rem] uppercase tracking-[0.2em] rounded-sm hover:bg-primary/90 transition-all editorial-shadow"
            >
              Submit Inquiry
            </motion.button>
          </form>
        </div>

        <div className="relative hidden lg:block overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGYKgRTcgUr85OQJcVYMQsNFjiJokrs5o01jKwjRlXHp65eyoko206EjVvRJ1gx45W-DbBaTXjjXfGNx9tjU-DkwnispLvQD6zKGr2B7cAWtGZGEusMiE4NcoJpzflIldOYgKdXuA2UeXZB_RobgjRECNQuwo_q84EiTwdfEWLl-iu08rgmNeNxAujOBUHlY-5OMMyKpwFDSBSjDzI8knhZwpUg8JojihTFsIk7mt4zRe8V918ZlCHh0_tZlUq6hTALx_a548OcQ3_" 
            alt="Atelier Interior"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-surface-container-low pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="font-headline text-2xl text-on-surface mb-8">
              Havens Bridal Services
            </div>
            <p className="text-sm text-tertiary leading-relaxed font-light max-w-xs">
              Crafting timeless elegance for the modern bride since 2014. Our atelier is dedicated to the art of the wedding experience.
            </p>
          </div>

          <div>
            <h4 className="font-label text-[0.65rem] uppercase tracking-[0.3em] text-primary mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Shipping & Returns', 'FAQ'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-tertiary hover:text-primary transition-colors font-light">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-label text-[0.65rem] uppercase tracking-[0.3em] text-primary mb-8">Contact</h4>
            <address className="not-italic space-y-4">
              <p className="text-sm text-tertiary font-light leading-relaxed">
                122 Atelier Row,<br />
                Fifth Avenue, NY
              </p>
              <p className="text-sm text-tertiary font-light">
                concierge@havensbridal.com
              </p>
            </address>
          </div>

          <div>
            <h4 className="font-label text-[0.65rem] uppercase tracking-[0.3em] text-primary mb-8">Social</h4>
            <div className="flex gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-tertiary hover:text-primary transition-colors">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-outline-variant/20 text-center">
          <p className="font-label text-[0.6rem] uppercase tracking-[0.3em] text-outline-variant">
            © 2024 Havens Bridal Services. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/10 selection:text-primary">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
