import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import HeroImageGrid from './HeroImageGrid';
import ParallaxHeroBackground from '../shared/ParallaxHeroBackground';

const trustItems = [
'Kezdőknek is érthető',
'Gyakorlatorientált',
'Fejlesztés + Oktatás + Támogatás',
'Türelmes, emberi segítség'];


const heroImages = [
{ src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600', alt: 'Képzés', h: 'h-52' },
{ src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600', alt: 'Konzultáció', h: 'h-36' },
{ src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600', alt: 'Csapat', h: 'h-36' },
{ src: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=600', alt: 'Webfejlesztés', h: 'h-52' }];


export default function HeroSection() {
  return (
    <div>
      <section className="relative overflow-hidden min-h-[90vh] flex items-center" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1A0A2E 35%, #1E0D35 65%, #120820 100%)' }}>
        {/* Background image overlay */}
        <ParallaxHeroBackground
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1800"
          speed={0.06}
          imgStyle={{ opacity: 0.30, filter: 'hue-rotate(200deg) saturate(1.4)' }}
          overlayStyle={{ background: 'linear-gradient(135deg, rgba(13,5,23,0.88) 0%, rgba(26,10,46,0.84) 50%, rgba(30,13,53,0.86) 75%, rgba(18,8,32,0.90) 100%)' }}
        />

        {/* Orange accent line top */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #F97316, #FB923C, #7C3AED)' }} />

        {/* Glow blobs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 65%)', filter: 'blur(48px)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="leading-[1.05] mb-4">
                
                <span className="block text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight opacity-100">Digitális

                </span>
                <span className="block text-2xl md:text-3xl font-light mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  tudás, ami
                </span>
                <span className="block text-5xl md:text-7xl lg:text-8xl font-black mt-1" style={{ background: 'linear-gradient(90deg, #F97316, #FB923C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  végre érthető.
                </span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-lg md:text-xl max-w-xl mb-4 leading-relaxed font-normal"
                style={{ color: 'rgba(255,255,255,0.65)' }}>
                
                Weboldalt és webshopot készítünk, Google-, Canva- és AI-képzéseket tartunk - érthetően, türelmesen, kezdőknek és vállalkozóknak.
              </motion.h2>

              {/* Szlogen */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 }}
                className="flex gap-6 mb-8">
                
                {['Fejlesztünk.', 'Tanítunk.', 'Támogatunk.'].map((s, i) =>
                <span key={i} className="text-sm md:text-base font-bold text-pulse-orange">{s}</span>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row flex-wrap gap-3 mb-12">
                
                <Link to="/tanfolyamok"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-white font-semibold rounded-[10px] transition-all text-[15px]"
                style={{ background: '#F97316', boxShadow: '0 8px 24px rgba(249,115,22,0.35)' }}>
                  Tanfolyamokat megnézem <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/konzultacio"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-white font-semibold rounded-[10px] transition-all text-[15px]"
                style={{ background: '#7C3AED', boxShadow: '0 8px 24px rgba(124,58,237,0.3)' }}>
                  Konzultációt kérek
                </Link>
                <Link to="/ai-automatizacio-cegeknek"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 font-semibold rounded-[10px] transition-all text-[15px] border-2"
                style={{ borderColor: 'rgba(255,255,255,0.35)', color: 'rgba(255,255,255,0.85)' }}>
                  AI automatizáció érdekel
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="grid grid-cols-3 gap-6 border-t pt-8"
                style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
                
                {[
                { n: '9+', label: 'tanfolyam' },
                { n: '100%', label: 'gyakorlati tudás' },
                { n: '1:1', label: 'konzultáció' }].
                map((s, i) =>
                <div key={i}>
                    <div className="text-3xl md:text-4xl font-black text-pulse-orange">{s.n}</div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.label}</div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right: interactive magnetic image grid */}
            <HeroImageGrid />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="bg-white border-b border-soft-border py-4 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center md:justify-between gap-x-8 gap-y-2">
            {trustItems.map((item, i) =>
            <div key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-pulse-orange shrink-0" />
                <span className="text-sm font-medium text-graphite/70">{item}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>);

}