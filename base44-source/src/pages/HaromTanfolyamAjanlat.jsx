import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, X, ArrowRight, Check } from 'lucide-react';

const COURSES = [
  { id: 1, title: 'Google Alapok', desc: 'Gmail, Drive, Naptár, Meet - érthetően, kezdőknek.', price: 9900, category: 'Google', path: '/google-alapok' },
  { id: 2, title: 'Canva mesterkurzus', desc: 'Gyönyörű grafikák tervezése egyszerűen, kezdőknek is.', price: 9900, category: 'Canva', path: '/canva' },
  { id: 3, title: 'Számítógépes alapok', desc: 'A legfontosabb digitális alapkészségek egy helyen.', price: 7900, category: 'Google', path: '/szamitogepes-alapok' },
  { id: 4, title: 'iOS és Android', desc: 'Okostelefon és tablet használata magabiztosan.', price: 7900, category: 'Okostelefon', path: '/ios-android' },
  { id: 5, title: 'AI Alapozás', desc: 'Mi az AI, hogyan használd a mindennapokban?', price: 12900, category: 'AI', path: '/ai-alapozas' },
  { id: 6, title: 'AI a munkában', desc: 'ChatGPT, szövegírás, feladatautomatizálás munkában.', price: 14900, category: 'AI', path: '/ai-a-munkaban' },
  { id: 7, title: 'AI Otthon', desc: 'Receptek, levelek, tervezés - AI a hétköznapokban.', price: 9900, category: 'AI', path: '/ai-otthon' },
  { id: 8, title: 'Webshop Kihívás', desc: 'Indítsd el a webshopod lépésről lépésre, érthetően.', price: 14900, category: 'Webshop', path: '/webshop-kihivas' },
  { id: 9, title: 'Vállalkozói Digitális Alapok', desc: 'Online jelenlét, eszközök és stratégia kezdő vállalkozóknak.', price: 12900, category: 'Google', path: '/vallalkozoi-digitalis-alapok' },
];

const CATEGORY_COLORS = {
  Google: '#4285F4',
  Canva: '#7C3AED',
  AI: '#F97316',
  Okostelefon: '#14B8A6',
  Webshop: '#22C55E',
};

const FILTERS = ['Összes', 'Google', 'Canva', 'AI', 'Okostelefon', 'Webshop'];

// Countdown to end of current day
function useCountdown() {
  const getTarget = () => {
    const t = new Date();
    t.setHours(23, 59, 59, 0);
    return t;
  };
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = getTarget() - new Date();
      if (diff <= 0) { setTimeLeft({ h: 0, m: 0, s: 0 }); return; }
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return timeLeft;
}

function pad(n) { return String(n).padStart(2, '0'); }

export default function HaromTanfolyamAjanlat() {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('Összes');
  const { h, m, s } = useCountdown();

  const toggleCart = (course) => {
    if (cart.find(c => c.id === course.id)) {
      setCart(cart.filter(c => c.id !== course.id));
    } else if (cart.length < 3) {
      setCart([...cart, course]);
    }
  };

  const inCart = (id) => cart.some(c => c.id === id);

  const freeItem = cart.length === 3
    ? [...cart].sort((a, b) => a.price - b.price)[0]
    : null;

  const total = cart.reduce((s, c) => s + c.price, 0) - (freeItem ? freeItem.price : 0);

  const filtered = filter === 'Összes' ? COURSES : COURSES.filter(c => c.category === filter);

  const scrollToCourses = () => {
    document.getElementById('tanfolyamok')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Minimal logo header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #F97316)' }}>
              <span className="text-white text-xs font-black">DT</span>
            </div>
            <span className="font-bold text-graphite text-sm hidden sm:block">Digitális TudásTér</span>
          </Link>

          {/* Cart indicator */}
          {cart.length > 0 && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
              className="flex items-center gap-3 bg-sandstone rounded-xl px-4 py-2 border border-soft-border">
              <ShoppingCart className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-semibold text-graphite">{cart.length}/3 tanfolyam</span>
              {freeItem && <span className="text-xs text-green-600 font-bold">✅ 1 INGYEN!</span>}
              {cart.length === 3 && (
                <span className="text-sm font-bold text-pulse-orange">{total.toLocaleString('hu-HU')} Ft</span>
              )}
            </motion.div>
          )}
        </div>
      </header>

      {/* HERO */}
      <section className="py-20 md:py-28 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 border"
            style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.35)' }}>
            <span className="text-sm font-semibold text-pulse-orange">⏰ Korlátozott ideig</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="leading-tight mb-6">
            <span className="block text-5xl md:text-7xl font-black text-white">3 tanfolyam</span>
            <span className="block text-3xl md:text-4xl font-light text-white/65 mt-2">ára</span>
            <span className="block text-5xl md:text-7xl font-black mt-1" style={{ color: '#F97316' }}>2 tanfolyam</span>
            <span className="block text-3xl md:text-4xl font-black" style={{ color: '#F97316' }}>áráért.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-xl mx-auto mb-8 leading-relaxed">
            Válassz 3 tanfolyamot, és az összesített árból automatikusan{' '}
            <strong className="text-white">33%-ot levonunk.</strong>{' '}
            Kuponkód sem kell.
          </motion.p>

          {/* Countdown */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-4 mb-10 rounded-2xl px-6 py-4"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <span className="text-white/60 text-sm">⏳ Az ajánlat lejár:</span>
            {[{ v: h, l: 'óra' }, { v: m, l: 'perc' }, { v: s, l: 'mp' }].map(({ v, l }, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-black text-white tabular-nums">{pad(v)}</div>
                <div className="text-xs text-white/65">{l}</div>
              </div>
            ))}
          </motion.div>

          <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            onClick={scrollToCourses}
            className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl text-lg transition-all hover:opacity-90 shadow-xl"
            style={{ background: '#F97316', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
            Megnézem a tanfolyamokat <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </section>

      {/* HOGYAN MŰKÖDIK */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-14" style={{ color: '#171226' }}>
            Hogyan működik az ajánlat?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '1', title: 'Válassz 3 tanfolyamot', desc: 'Böngészd az elérhető képzéseket és tedd kosárba azt a 3-at, amit most a legjobban használnál.' },
              { n: '2', title: 'Az ajánlat automatikusan aktiválódik', desc: 'Ha 3 tanfolyam a kosárban van, a legolcsóbbikat automatikusan levesszük az árból - kuponkód sem kell.' },
              { n: '3', title: 'Azonnal elkezdheted', desc: 'A vásárlás után azonnal hozzáférsz a tanfolyamokhoz - saját tempódban, akárhányszor.' },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-all"
                style={{ borderTop: `4px solid ${['#7C3AED', '#F97316', '#22C55E'][i]}` }}>
                <div className="w-10 h-10 rounded-full text-white font-black text-lg flex items-center justify-center mb-4"
                  style={{ background: ['#7C3AED', '#F97316', '#22C55E'][i] }}>
                  {s.n}
                </div>
                <h3 className="font-bold text-graphite text-lg mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* KALKULÁTOR */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-2" style={{ color: '#171226' }}>
            Mit jelent ez Ft-ban?
          </h2>
          <p className="text-center text-muted-foreground mb-10">Néhány valódi példa - hogy lásd, mennyit spórolhatsz.</p>
          <div className="space-y-4">
            {[
              {
                label: '3 × Google modul',
                normal: '3 × 19.990 = 59.970 Ft',
                discounted: '40.180 Ft',
                saving: 'spórolsz: 19.790 Ft',
              },
              {
                label: 'AI Alapozó + AI Munkában + Canva Alapok',
                normal: '14.990 + 19.990 + 14.990 = 49.970 Ft',
                discounted: '33.480 Ft',
                saving: 'spórolsz: 16.490 Ft',
              },
              {
                label: 'Google ALL IN + Canva Pro + AI Munkában',
                normal: '75.990 + 34.990 + 19.990 = 130.970 Ft',
                discounted: '87.750 Ft',
                saving: 'spórolsz: 43.220 Ft',
              },
            ].map((ex, i) => (
              <div key={i} className="rounded-2xl border border-soft-border p-5 flex flex-col sm:flex-row sm:items-center gap-4 bg-white hover:shadow-md transition-all">
                <div className="flex-1">
                  <p className="font-bold text-graphite mb-1">{ex.label}</p>
                  <p className="text-sm text-muted-foreground line-through">{ex.normal}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-2xl font-black text-pulse-orange">→ {ex.discounted}</p>
                  <p className="text-xs text-green-600 font-semibold">{ex.saving}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/tanfolyamok"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base"
              style={{ background: '#F97316', boxShadow: '0 6px 24px rgba(249,115,22,0.35)' }}>
              Kiválasztom a 3 tanfolyamomat <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* TANFOLYAM VÁLASZTÓ */}
      <section id="tanfolyamok" className="py-16 md:py-24 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Válaszd ki a 3 tanfolyamodat
            </h2>
            <p className="text-white/60 text-lg">
              Minden tanfolyam önállóan is megvásárolható - de 3 egyszerre a legjobb.
            </p>
          </div>

          {/* Cart summary */}
          {cart.length > 0 && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="mb-8 rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {cart.map(c => (
                    <span key={c.id}
                      className="inline-flex items-center gap-2 text-sm rounded-full px-3 py-1 text-white"
                      style={{ background: freeItem?.id === c.id ? 'rgba(34,197,94,0.25)' : 'rgba(249,115,22,0.25)', border: `1px solid ${freeItem?.id === c.id ? '#22C55E' : '#F97316'}` }}>
                      {c.title}
                      {freeItem?.id === c.id && <span className="text-green-400 font-bold">INGYEN</span>}
                      <button onClick={() => toggleCart(c)}><X className="w-3 h-3 opacity-60 hover:opacity-100" /></button>
                    </span>
                  ))}
                </div>
                {cart.length === 3 && (
                  <div className="text-right">
                    <div className="text-white/70 text-sm line-through">{cart.reduce((s, c) => s + c.price, 0).toLocaleString('hu-HU')} Ft</div>
                    <div className="text-2xl font-black text-pulse-orange">{total.toLocaleString('hu-HU')} Ft</div>
                  </div>
                )}
              </div>
              {cart.length < 3 && (
                <p className="text-white/70 text-sm mt-3">
                  Még {3 - cart.length} tanfolyamot válassz az ajánlat aktiválásához!
                </p>
              )}
            </motion.div>
          )}

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={filter === f
                  ? { background: '#F97316', color: '#fff' }
                  : { background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.2)' }}>
                {f}
              </button>
            ))}
          </div>

          {/* Course cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((course, i) => {
              const added = inCart(course.id);
              const isFree = freeItem?.id === course.id;
              return (
                <motion.div key={course.id} initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="rounded-2xl overflow-hidden flex flex-col"
                  style={{
                    background: added ? 'rgba(249,115,22,0.12)' : 'rgba(255,255,255,0.07)',
                    border: `1px solid ${added ? '#F97316' : 'rgba(255,255,255,0.15)'}`,
                  }}>
                  <div className="p-5 flex-1">
                    <span className="inline-block text-xs font-bold rounded-full px-3 py-1 mb-3"
                      style={{ background: CATEGORY_COLORS[course.category] + '33', color: CATEGORY_COLORS[course.category] }}>
                      {course.category}
                    </span>
                    {isFree && (
                      <span className="inline-block text-xs font-bold rounded-full px-3 py-1 mb-3 ml-2 bg-green-500/20 text-green-400">
                        🎁 INGYEN
                      </span>
                    )}
                    <h3 className="font-bold text-white text-base mb-2">{course.title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed mb-4">{course.desc}</p>
                    <div className="text-xl font-black text-white">{course.price.toLocaleString('hu-HU')} Ft</div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      onClick={() => toggleCart(course)}
                      disabled={!added && cart.length >= 3}
                      className="w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
                      style={added
                        ? { background: '#F97316', color: '#fff' }
                        : cart.length >= 3
                          ? { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)', cursor: 'not-allowed' }
                          : { background: 'rgba(249,115,22,0.2)', color: '#F97316', border: '1px solid rgba(249,115,22,0.4)' }}>
                      {added ? <><Check className="w-4 h-4" /> Hozzáadva</> : 'Kosárba'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Checkout block */}
          {cart.length === 3 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded-2xl p-8 text-center"
              style={{ background: 'rgba(249,115,22,0.15)', border: '2px solid #F97316' }}>
              <p className="text-white text-lg font-bold mb-1">🎉 Szuper! Az ajánlat aktiválódott.</p>
              <p className="text-white/60 text-sm mb-4">
                <span className="line-through">{cart.reduce((s, c) => s + c.price, 0).toLocaleString('hu-HU')} Ft</span>
                {' → '}
                <strong className="text-pulse-orange text-xl">{total.toLocaleString('hu-HU')} Ft</strong>
                {' '}(a {freeItem?.title} ingyen!)
              </p>
              <Link to="/checkout"
                className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl text-base"
                style={{ background: '#F97316', boxShadow: '0 8px 24px rgba(249,115,22,0.4)' }}>
                Megrendelem <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* MIÉRT ÉRDEMES */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-14" style={{ color: '#171226' }}>
            Miért tanfolyam és nem YouTube?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { emoji: '📋', title: 'Strukturált, lépésről lépésre', desc: 'Nem kell órákat keresni, mi összeraktuk a helyes sorrendet.', color: '#7C3AED' },
              { emoji: '🎯', title: 'Gyakorlatorientált', desc: 'Minden lecke után tudod, mit kell csinálni - nem csak nézel.', color: '#F97316' },
              { emoji: '🤝', title: 'Kérdezni is lehet', desc: 'Nem egyedül küzdesz - ha elakadsz, segítünk.', color: '#22C55E' },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-7 border border-gray-100 shadow-sm text-center"
                style={{ borderTop: `4px solid ${c.color}` }}>
                <div className="text-4xl mb-4">{c.emoji}</div>
                <h3 className="font-bold text-graphite text-lg mb-2">{c.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-20 md:py-28 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-2">Ne halaszd tovább.</h2>
          <p className="text-2xl md:text-3xl font-bold mb-10" style={{ color: '#F97316' }}>
            3 tanfolyam. Az egyik ingyen.
          </p>
          <button onClick={scrollToCourses}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-5 text-white font-bold rounded-xl text-lg transition-all hover:opacity-90"
            style={{ background: '#F97316', boxShadow: '0 10px 40px rgba(249,115,22,0.45)' }}>
            Kiválasztom a 3 tanfolyamomat <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-white/35 text-sm mt-6">
            Ha mégsem vagy elégedett, 30 napon belül visszatérítjük a vételárat.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 px-4 text-center border-t border-gray-100">
        <p className="text-sm text-muted-foreground">
          © 2025 Digitális TudásTér | Bartos Balázs |{' '}
          <Link to="/aszf" className="hover:text-pulse-orange transition-colors">ÁSZF</Link>
          {' | '}
          <Link to="/adatkezeles" className="hover:text-pulse-orange transition-colors">Adatkezelési tájékoztató</Link>
        </p>
      </footer>
    </div>
  );
}