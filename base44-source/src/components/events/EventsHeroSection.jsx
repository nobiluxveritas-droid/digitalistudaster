import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EventsHeroSection({ onScrollToSearch, onScrollToInterest }) {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-24 px-4"
      style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 40%, #1E0D35 70%, #0A1628 100%)' }}>
      
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(30%, -35%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(-20%, 30%)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 mb-8 border"
          style={{ background: 'rgba(255,122,26,0.15)', borderColor: 'rgba(255,122,26,0.4)' }}>
          <Calendar className="w-4 h-4 text-pulse-orange" />
          <span className="text-sm font-bold text-pulse-orange">Képzések és események</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
          Képzések és események <span className="bg-gradient-to-r from-pulse-orange via-purple-400 to-purple-600 bg-clip-text text-transparent">2026</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-white/75 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
          Válassz tanfolyamot, webináriumot vagy projektprogramot. Nézd meg a részleteket, jelentkezz a következő időpontra, vagy vásárold meg közvetlenül a kiválasztott képzést.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          
          {/* Primary CTA */}
          <button onClick={onScrollToSearch}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #FF7A1A 0%, #FF6B00 100%)', boxShadow: '0 12px 40px rgba(255,122,26,0.5)' }}>
            Következő időpontok
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Secondary CTA */}
          <Link to="/tanfolyamok"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.25)', border: '2px solid', color: 'rgba(255,255,255,0.9)' }}>
            Tanfolyamok megtekintése
            <ArrowRight className="w-5 h-5" />
          </Link>

          {/* Tertiary CTA */}
          <button onClick={onScrollToInterest}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            style={{ background: 'rgba(255,122,26,0.15)', color: '#FF7A1A', border: '2px solid rgba(255,122,26,0.4)' }}>
            Más időpontot kérek
          </button>
        </motion.div>
      </div>
    </section>
  );
}