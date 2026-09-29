import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Share2 } from 'lucide-react';
import SectionWrapper from '../components/shared/SectionWrapper';
import ContactForm from '../components/shared/ContactForm';

export default function Contact() {
  useEffect(() => {
    document.title = 'Kapcsolat | Digitális TudásTér';
  }, []);

  return (
    <div>
      <section className="pt-12 pb-16 md:pt-20 md:pb-20 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4">
            Kapcsolat
          </motion.h1>
          <p className="text-lg text-white/70">
            Kérdésed van? Írj nekünk, és hamarosan válaszolunk.
          </p>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-deep-purple">Elérhetőségek</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-light-orange flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-pulse-orange" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">E-mail</p>
                  <a href="mailto:info@digitalistudaster.hu"
                    aria-label="E-mail küldése: info@digitalistudaster.hu"
                    className="font-medium text-graphite hover:text-pulse-orange transition-colors underline underline-offset-2">
                    info@digitalistudaster.hu
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-light-orange flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-pulse-orange" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Telefon</p>
                  <a href="tel:+36301595952"
                    aria-label="Telefonhívás indítása: +36 30 159 5952"
                    className="font-medium text-graphite hover:text-pulse-orange transition-colors">
                    +36 30 159 5952
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-light-orange flex items-center justify-center shrink-0">
                  <Share2 className="w-5 h-5 text-pulse-orange" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Közösségi média</p>
                  <div className="space-y-1.5 mt-1">
                    <a href="https://www.facebook.com/digitalistudaster/" target="_blank" rel="noopener noreferrer"
                      className="block text-sm font-medium text-graphite hover:text-pulse-orange transition-colors">Facebook</a>
                    <a href="https://www.youtube.com/@DigitalisTudasTer" target="_blank" rel="noopener noreferrer"
                      className="block text-sm font-medium text-graphite hover:text-pulse-orange transition-colors">YouTube</a>
                    <a href="https://www.tiktok.com/@digitalistudaster" target="_blank" rel="noopener noreferrer"
                      className="block text-sm font-medium text-graphite hover:text-pulse-orange transition-colors">TikTok</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-sandstone rounded-2xl p-5 border border-soft-border">
              <h3 className="font-bold text-graphite mb-2 text-sm">Válaszidő</h3>
              <p className="text-sm text-muted-foreground">
                Általában 1-2 munkanapon belül válaszolunk az üzenetekre.
              </p>
            </div>

            {/* Calendar placeholder */}
            <div className="bg-white rounded-2xl border-2 border-dashed border-soft-border p-5 text-center">
              <p className="text-sm text-muted-foreground">📅 Online időpontfoglaló hamarosan</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}