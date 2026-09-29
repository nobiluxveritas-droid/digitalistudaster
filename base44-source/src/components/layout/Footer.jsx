import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, LogIn, Sparkles } from 'lucide-react';
import NewsletterSignup from './NewsletterSignup';

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/digitalistudaster/',
    path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@DigitalisTudasTer',
    path: 'M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@digitalistudaster',
    path: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.48a8.28 8.28 0 0 0 4.84 1.55V7.58a4.84 4.84 0 0 1-1.07-.89z',
  },
];

const footerSections = [
  {
    title: 'Tanfolyamok',
    links: [
      { label: 'Google tanfolyamok', path: '/google-tanfolyamok' },
      { label: 'Canva képzések', path: '/canva-kepzesek' },
      { label: 'AI képzések', path: '/ai-kepzesek' },
      { label: 'Okostelefon & számítógép', path: '/okostelefon-szamitogep' },
      { label: 'Összes tanfolyam', path: '/tanfolyamok' },
    ],
  },
  {
    title: 'Szolgáltatások',
    links: [
      { label: 'Weboldal-készítés', path: '/weboldal-keszites' },
      { label: 'Webshopkészítés', path: '/webshop-keszites' },
      { label: 'AI automatizáció', path: '/ai-automatizacio-cegeknek' },
      { label: 'Marketing csomagok', path: '/marketing-csomagok' },
      { label: 'Konzultáció', path: '/konzultacio' },
    ],
  },
  {
    title: 'Újdonságok',
    links: [
      { label: 'Tudástár', path: '/tudastar' },
      { label: 'Események', path: '/esemenyek' },
      { label: 'Referenciák', path: '/referenciak' },
      { label: 'Weboldal kihívás', path: '/weboldal-kihivas' },
      { label: 'AI felmérő', path: '/ai-automatizacio-felmero' },
    ],
  },
  {
    title: 'Információk',
    links: [
      { label: 'Rólam', path: '/rolam' },
      { label: 'Kapcsolat', path: '/kapcsolat' },
      { label: 'GYIK', path: '/gyik' },
      { label: 'Szolgáltatások', path: '/szolgaltatasok' },
    ],
  },
];

const legalLinks = [
  { label: 'ÁSZF', path: '/aszf' },
  { label: 'Adatkezelési tájékoztató', path: '/adatkezeles' },
  { label: 'Impresszum', path: '/impresszum' },
  { label: 'Cookie tájékoztató', path: '/cookie-tajekoztato' },
  { label: 'Elállási tájékoztató', path: '/elallas' },
  { label: 'Fizetés & számlázás', path: '/fizetes-szamlazas' },
  { label: 'Panaszkezelés', path: '/panaszkezeles' },
];

export default function Footer() {
  return (
    <footer className="bg-graphite text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Felső sáv: brand + hírlevél */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pb-10 border-b border-white/10">
          {/* Brand + contact */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pulse-orange to-deep-purple flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">
                Digitális <span className="text-pulse-orange">TudásTér</span>
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-4 max-w-sm">
              Digitális tudás, ami végre érthető. Tanfolyamok, konzultáció és digitális megoldások egy helyen.
            </p>
            <div className="space-y-2.5 text-sm mb-4">
              <a href="mailto:info@digitalistudaster.hu"
                aria-label="E-mail küldése: info@digitalistudaster.hu"
                className="flex items-center gap-2 text-white/70 hover:text-pulse-orange transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>info@digitalistudaster.hu</span>
              </a>
              <a href="tel:+36301595952"
                aria-label="Telefonhívás indítása: +36 30 159 5952"
                className="flex items-center gap-2 text-white/70 hover:text-pulse-orange transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+36 30 159 5952</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110 shadow-md"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}>
                <LogIn className="w-4 h-4" />
                Belépés
              </Link>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-pulse-orange/10 hover:bg-pulse-orange flex items-center justify-center transition-all hover:scale-110 group">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-pulse-orange group-hover:text-white transition-colors">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Hírlevél */}
          <div className="lg:pl-8 lg:border-l lg:border-white/10">
            <NewsletterSignup />
          </div>
        </div>

        {/* Alsó sáv: linkek */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-sm mb-4 text-white/80 flex items-center gap-1.5">
                {section.title === 'Újdonságok' && <Sparkles className="w-3.5 h-3.5 text-pulse-orange" />}
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-white/65 hover:text-pulse-orange transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Jogi */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs font-semibold text-white/70 mb-3 uppercase tracking-wide">Jogi információk</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5">
            {legalLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-xs text-white/60 hover:text-pulse-orange transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-xs text-white/55">
            © {new Date().getFullYear()} NobiLux Veritas Bt. (Digitális TudásTér) · Adószám: 20999689-1-07 · Minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}