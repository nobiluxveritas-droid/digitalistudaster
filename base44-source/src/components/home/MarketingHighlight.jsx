import React from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, CheckCircle, ArrowRight } from 'lucide-react';
import SectionWrapper from '../shared/SectionWrapper';

const highlights = [
  'Egyedi stratégia, nem sablon',
  'Mérhető, átlátható kampányok',
  'Hirdetési költség és marketingmunka aránya egyedileg',
  'Kreatív, szöveg és automatizáció támogatás',
];

export default function MarketingHighlight() {
  return (
    <SectionWrapper alt>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-5">
            <Megaphone className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Havi marketing csomagok</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-4 leading-tight">
            Marketing rendszer a vállalkozásod növekedéséhez
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            A csomagok havi marketing keretet jelentenek - konzultáció alapján döntjük el, mennyi menjen hirdetési költésre és mennyi jusson a kampánykezelésre, kreatívokra, szövegírásra és automatizációra.
          </p>
          <ul className="space-y-2.5 mb-8">
            {highlights.map((h, i) => (
              <li key={i} className="flex items-center gap-2.5 text-sm text-graphite/80">
                <CheckCircle className="w-4 h-4 text-pulse-orange shrink-0" />
                {h}
              </li>
            ))}
          </ul>
          <Link to="/marketing-csomagok"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 6px 24px rgba(255,122,26,0.35)' }}>
            Csomagok megtekintése <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { name: 'Start', price: '99.000', color: '#0EA5E9' },
            { name: 'Növekedés', price: '199.000', color: '#7C3AED' },
            { name: 'Pro', price: '299.000', color: '#F97316', featured: true },
            { name: 'Business', price: '599.000', color: '#059669' },
          ].map((pkg, i) => (
            <div key={i}
              className={`rounded-2xl p-4 text-center transition-all ${pkg.featured ? 'ring-2 ring-pulse-orange' : ''}`}
              style={{
                background: pkg.featured ? 'linear-gradient(135deg, #1A0D35, #2D1060)' : 'white',
                border: pkg.featured ? 'none' : '1px solid #E8DED3',
              }}>
              <div className="w-2 h-2 rounded-full mx-auto mb-2" style={{ background: pkg.color }} />
              <p className={`text-xs font-semibold mb-1 ${pkg.featured ? 'text-white/70' : 'text-muted-foreground'}`}>{pkg.name}</p>
              <p className={`text-base font-black ${pkg.featured ? 'text-pulse-orange' : 'text-graphite'}`}>{pkg.price} Ft</p>
              <p className={`text-xs ${pkg.featured ? 'text-white/65' : 'text-muted-foreground'}`}>/ hó</p>
              {pkg.featured && <span className="inline-block mt-1.5 text-xs font-bold text-pulse-orange">Ajánlott</span>}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}