import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, GraduationCap, ArrowRight, ShoppingCart, Phone, LogIn } from 'lucide-react';
import { useCart } from '../../lib/cart';
import { trackConsultationClick } from '../../lib/analytics';
import { base44 } from '@/api/base44Client';
import CartDrawer from '../shared/CartDrawer';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Tudástár', path: '/tudastar' },
  {
    label: 'Tanfolyamok',
    path: '/tanfolyamok',
    children: [
      { label: 'Google tanfolyamok', path: '/google-tanfolyamok' },
      { label: 'Canva képzések', path: '/canva-kepzesek' },
      { label: 'AI képzések', path: '/ai-kepzesek' },
      { label: 'Okostelefon & számítógép', path: '/okostelefon-szamitogep' },
      { label: 'Webshop kihívás', path: '/webshop-kihivas' },
      { label: 'Weboldal kihívás', path: '/weboldal-kihivas' },
      { label: 'Vállalkozói digitális alapok', path: '/vallalkozoi-digitalis-alapok' },
    ],
    footer: { label: '→ Összes tanfolyam megtekintése', path: '/tanfolyamok' },
  },
  {
    label: 'Szolgáltatások',
    path: '/szolgaltatasok',
    children: [
      { label: 'Weboldal készítés', path: '/weboldal-keszites' },
      { label: 'Webshop készítés', path: '/webshop-keszites' },
      { label: 'AI weboldal készítés', path: '/ai-weboldal-latvanyterv' },
      { label: 'AI webshop készítés', path: '/ai-webshop-latvanyterv' },
      { label: 'AI automatizáció cégeknek', path: '/ai-automatizacio-cegeknek' },
      { label: 'Marketing csomagok', path: '/marketing-csomagok' },
      { label: 'Látványterves árajánlat', path: '/latvanyterves-arajanlat' },
      { label: 'Digitális konzultáció', path: '/konzultacio' },
      { label: 'Referenciák', path: '/referenciak' },
    ],
    footer: { label: '→ Összes szolgáltatás megtekintése', path: '/szolgaltatasok' },
  },
  { label: 'Rólam', path: '/rolam' },
  { label: 'Kapcsolat', path: '/kapcsolat' },
];

const mobileAllLinks = [
  { label: 'Tudástár', path: '/tudastar' },
  { label: 'Tanfolyamok', path: '/tanfolyamok' },
  { label: 'Google tanfolyamok', path: '/google-tanfolyamok', sub: true },
  { label: 'Canva képzések', path: '/canva-kepzesek', sub: true },
  { label: 'AI képzések', path: '/ai-kepzesek', sub: true },
  { label: 'Okostelefon & számítógép', path: '/okostelefon-szamitogep', sub: true },
  { label: 'Webshop kihívás', path: '/webshop-kihivas', sub: true },
  { label: 'Weboldal kihívás', path: '/weboldal-kihivas', sub: true },
  { label: 'Vállalkozói digitális alapok', path: '/vallalkozoi-digitalis-alapok', sub: true },
  { label: 'Szolgáltatások', path: '/szolgaltatasok' },
  { label: 'Weboldal készítés', path: '/weboldal-keszites', sub: true },
  { label: 'Webshop készítés', path: '/webshop-keszites', sub: true },
  { label: 'AI weboldal készítés', path: '/ai-weboldal-latvanyterv', sub: true },
  { label: 'AI webshop készítés', path: '/ai-webshop-latvanyterv', sub: true },
  { label: 'AI automatizáció cégeknek', path: '/ai-automatizacio-cegeknek', sub: true },
  { label: 'Marketing csomagok', path: '/marketing-csomagok', sub: true },
  { label: 'Látványterves árajánlat', path: '/latvanyterves-arajanlat', sub: true },
  { label: 'Digitális konzultáció', path: '/konzultacio', sub: true },
  { label: 'Referenciák', path: '/referenciak', sub: true },
  { label: 'Rólam', path: '/rolam' },
  { label: 'Kapcsolat', path: '/kapcsolat' },
];

function DropdownMenu({ link, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.15 }}
      className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-soft-border p-2 z-50"
    >
      {link.children.map((child) => (
        <Link key={child.path} to={child.path} onClick={onClose}
          className="block px-4 py-2.5 text-sm rounded-xl hover:bg-sandstone transition-colors text-graphite/80 hover:text-graphite font-medium">
          {child.label}
        </Link>
      ))}
      {link.footer && (
        <>
          <div className="my-1.5 border-t border-soft-border" />
          <Link to={link.footer.path} onClick={onClose}
            className="flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl bg-light-orange/40 hover:bg-light-orange transition-colors text-pulse-orange font-semibold">
            {link.footer.label}
          </Link>
        </>
      )}
    </motion.div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();
  const timeoutRef = useRef(null);
  const cartItems = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setOpenDropdown(null); }, [location]);

  const handleMouseEnter = (path) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(path);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <>
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-soft-border'
        : 'bg-white border-b border-soft-border'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-[70px]'}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pulse-orange to-deep-purple flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-graphite hidden sm:block">
              Digitális <span className="bg-gradient-to-r from-pulse-orange to-dtt-purple bg-clip-text text-transparent">TudásTér</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => link.children && handleMouseEnter(link.path)}
                onMouseLeave={link.children ? handleMouseLeave : undefined}
              >
                <Link to={link.path}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1 ${
                    location.pathname === link.path || location.pathname.startsWith(link.path + '/')
                      ? 'text-pulse-orange'
                      : 'text-graphite/75 hover:text-graphite hover:bg-sandstone'
                  }`}>
                  {link.label}
                  {link.children && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === link.path ? 'rotate-180' : ''}`} />
                  )}
                </Link>
                <AnimatePresence>
                  {link.children && openDropdown === link.path && (
                    <DropdownMenu link={link} onClose={() => setOpenDropdown(null)} />
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Phone micro-CTA */}
            <a
              href="tel:+36301595952"
              aria-label="Telefonhívás indítása: +36 30 159 5952"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[10px] text-sm font-semibold text-graphite/75 hover:text-pulse-orange hover:bg-light-orange/60 transition-all group border border-transparent hover:border-light-orange"
            >
              <span className="w-7 h-7 rounded-lg bg-light-orange/70 flex items-center justify-center group-hover:bg-light-orange transition-colors">
                <Phone className="w-3.5 h-3.5 text-pulse-orange" />
              </span>
              <span className="hidden xl:block">+36 30 159 5952</span>
            </a>
            <Link to="/konzultacio"
              onClick={() => trackConsultationClick('navbar_desktop')}
            className="inline-flex items-center gap-2 bg-pulse-orange hover:bg-pulse-orange/90 text-white font-semibold px-5 py-2.5 rounded-[10px] transition-all shadow-md shadow-pulse-orange/20 hover:shadow-lg hover:shadow-pulse-orange/30 text-sm">
              Konzultációt kérek
            </Link>
            {/* Belépés gomb */}
            <button onClick={() => base44.auth.redirectToLogin(window.location.href)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-sm font-semibold text-white transition-all hover:brightness-110 shadow-md"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}>
              <LogIn className="w-4 h-4" />
              Belépés
            </button>
            {/* Cart icon – right corner */}
            <button onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-xl hover:bg-sandstone transition-colors"
              aria-label="Kosár">
              <ShoppingCart className="w-5 h-5 text-graphite" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-pulse-orange text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">{cartItems.length}</span>
              )}
            </button>
          </div>

          {/* Mobile: cart + toggle */}
          <div className="flex lg:hidden items-center gap-1">
            <a
              href="tel:+36301595952"
              aria-label="Telefonhívás indítása: +36 30 159 5952"
              className="p-2 rounded-xl hover:bg-light-orange/60 transition-colors flex items-center justify-center"
            >
              <Phone className="w-5 h-5 text-pulse-orange" />
            </a>
            <button onClick={() => base44.auth.redirectToLogin(window.location.href)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] text-xs font-semibold text-white transition-all hover:brightness-110 shrink-0"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}>
              <LogIn className="w-3.5 h-3.5" />
              Belépés
            </button>
            <button onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-xl hover:bg-sandstone transition-colors"
              aria-label="Kosár">
              <ShoppingCart className="w-5 h-5 text-graphite" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-pulse-orange text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">{cartItems.length}</span>
              )}
            </button>
          <button
            className="lg:hidden p-2 rounded-xl hover:bg-sandstone transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-soft-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {mobileAllLinks.map((link) => (
                <Link key={link.path + link.label} to={link.path}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    link.sub
                      ? 'pl-8 text-graphite/60 hover:bg-sandstone hover:text-graphite'
                      : 'text-graphite/85 hover:bg-sandstone hover:text-graphite font-semibold'
                  }`}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 pb-1 space-y-2">
                <Link to="/login"
                  className="flex items-center justify-center gap-2 w-full text-white font-semibold py-3 rounded-[10px] transition-all text-sm"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}>
                  <LogIn className="w-4 h-4" /> Belépés
                </Link>
                <Link to="/konzultacio"
                  onClick={() => trackConsultationClick('navbar_mobile')}
                  className="flex items-center justify-center gap-2 w-full bg-pulse-orange hover:bg-pulse-orange/90 text-white font-semibold py-3 rounded-[10px] transition-all text-sm">
                  Konzultációt kérek <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>  );
}