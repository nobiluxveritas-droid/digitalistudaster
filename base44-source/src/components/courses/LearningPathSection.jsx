import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const LEARNING_PATHS = [
  {
    phase: 1,
    title: 'Digitális biztonság és alapok',
    description: 'Ismerkedj a számítógéppel és a telefonnal, mint mindennapi eszközökkel.',
    courses: [
      { name: 'Windows / Mac Alapismeretek', slug: 'windows-mac-alapismeretek', duration: '12 óra' },
      { name: 'Android / iPhone Alapismeretek', slug: 'android-iphone-alapismeretek', duration: '6 óra' },
    ],
    color: '#1E6FD9',
  },
  {
    phase: 2,
    title: 'Google rendszer',
    description: 'Tanuld meg a Google teljes ökoszisztémáját - Chrome-tól Fotókig.',
    courses: [
      { name: 'Google Chrome Mini', slug: 'google-chrome', duration: '8 óra' },
      { name: 'Google Gmail Mini', slug: 'google-gmail', duration: '8 óra' },
      { name: 'Google Drive Mini', slug: 'google-drive', duration: '8 óra' },
      { name: 'Google Meet + Naptár + Fordító', slug: 'google-meet-naptar-fordito', duration: '8 óra' },
      { name: 'YouTube + Fotók + Wallet', slug: 'youtube-fotok-wallet', duration: '8 óra' },
    ],
    color: '#3A7BF7',
    earlyBird: 'Vagy egy tanfolyamban: Google ALL IN (32 óra)',
  },
  {
    phase: 3,
    title: 'Kreatív tartalom',
    description: 'Tanulj meg vizuális tartalmat létrehozni - posztok, grafikák, prezentációk.',
    courses: [
      { name: 'Canva Alapok', slug: 'canva-alapok', duration: '12 óra' },
      { name: 'Canva Haladó', slug: 'canva-halado', duration: '12 óra' },
      { name: 'Canva Pro + AI', slug: 'canva-pro', duration: '12 óra' },
    ],
    color: '#18BFD6',
  },
  {
    phase: 4,
    title: 'AI használat',
    description: 'Ismerd meg az AI-t - otthon, a munkában, és a vállalkozásban.',
    courses: [
      { name: 'AI Otthon', slug: 'ai-otthon', duration: '3 óra', badge: 'Legjobb belépő' },
      { name: 'AI Alapozó Képzés', slug: 'ai-alapozo', duration: '6 óra' },
      { name: 'AI a Munkában', slug: 'ai-a-munkaban', duration: '8 óra' },
      { name: 'AI a Vállalkozásban', slug: 'ai-vallalkozasban', duration: '8 óra' },
    ],
    color: '#6B35D8',
  },
  {
    phase: 5,
    title: 'Vállalkozói alkalmazás',
    description: 'Egy csomagban: minden, amit egy vállalkozónak tudnia kell digitálisan.',
    courses: [
      { name: 'Vállalkozói Digitális Alapok', slug: 'vallalkozoi-digitalis-alapok', duration: 'Többhetes program' },
    ],
    color: '#24517F',
  },
  {
    phase: 6,
    title: 'Projektprogramok',
    description: 'Fejlessz valódi projekteket - weboldalakat és webshopokat.',
    courses: [
      { name: 'Weboldal Kihívás', slug: 'weboldal-kihivas', duration: '14 nap, projektalapú' },
      { name: 'Webshop Kihívás', slug: 'webshop-kihivas', duration: '14 nap, projektalapú' },
    ],
    color: '#FF7A1A',
  },
];

export default function LearningPathSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-graphite mb-4">
            Milyen sorrendben érdemes haladni?
          </h2>
          <p className="text-lg text-graphite/70 max-w-2xl mx-auto">
            Ez a tanulási út segít, hogy lépésről lépésre felépítsed a digitális tudásodat - az alapoktól a projektprogramokig.
            Nem szükséges szigorúan ezt az útvonalat követni, de logikus és hatékony.
          </p>
        </motion.div>

        {/* Learning Path */}
        <div className="space-y-8">
          {LEARNING_PATHS.map((phase, i) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1 }}>
              
              {/* Phase header */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  style={{ background: phase.color }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 mt-1">
                  {phase.phase}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-graphite mb-1">
                    {phase.title}
                  </h3>
                  <p className="text-graphite/70">
                    {phase.description}
                  </p>
                </div>
              </div>

              {/* Courses grid */}
              <div className="ml-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                {phase.courses.map((course) => (
                  <Link
                    key={course.slug}
                    to={`/tanfolyamok/${course.slug}`}
                    className="p-3 rounded-lg border-2 border-soft-border hover:border-pulse-orange hover:bg-warm-pearl transition-all group">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-pulse-orange mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-graphite text-sm group-hover:text-pulse-orange transition-colors line-clamp-2">
                          {course.name}
                        </p>
                        <p className="text-xs text-graphite/60">
                          {course.duration}
                        </p>
                        {course.badge && (
                          <span className="text-xs font-semibold text-green-700 bg-green-100 px-1.5 py-0.5 rounded mt-1 inline-block">
                            {course.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* EarlyBird option */}
              {phase.earlyBird && (
                <div className="ml-8 p-3 rounded-lg bg-orange-50 border border-orange-200 text-sm text-graphite/80">
                  💡 {phase.earlyBird}
                </div>
              )}

              {/* Arrow to next phase */}
              {phase.phase < LEARNING_PATHS.length && (
                <div className="flex justify-center mt-8">
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}>
                    <ArrowDown className="w-6 h-6 text-pulse-orange" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-deep-purple to-graphite text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Kész elindulni?
          </h3>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Az összes képzésünk online vagy személyesen elérhető. Nézd meg az aktuális időpontokat és válaszd az ideális kurzust!
          </p>
          <Link
            to="/esemenyek"
            className="inline-block px-8 py-3 rounded-lg bg-pulse-orange text-white font-bold hover:opacity-90 transition-opacity">
            Nézd meg az eseményeket →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}