import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import SectionWrapper from '../../components/shared/SectionWrapper';

export default function LegalLayout({ title, desc, date, children }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-14 md:py-20 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #7C3AED 0%, transparent 60%), radial-gradient(circle at 70% 50%, #F97316 0%, transparent 60%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-5 border"
            style={{ background: 'rgba(124,58,237,0.2)', borderColor: 'rgba(124,58,237,0.4)' }}>
            <FileText className="w-4 h-4 text-purple-300" />
            <span className="text-sm font-semibold text-purple-300">Jogi dokumentum</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
            {title}
          </motion.h1>
          {desc && <p className="text-white/60 text-base mb-2">{desc}</p>}
          {date && <p className="text-white/65 text-sm">{date}</p>}
        </div>
      </section>

      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl border border-soft-border p-6 md:p-10 shadow-sm">
            <div className="prose-legal">
              {children}
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-6 text-center text-xs text-muted-foreground">
            <p>NobiLux Veritas Bt. · Digitális TudásTér · 2458 Kulcs, Ifjúság utca 32. · <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a></p>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}