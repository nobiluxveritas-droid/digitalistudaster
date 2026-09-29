import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, BookOpen, Search } from 'lucide-react';
import { articles, CATEGORIES, getCategoryColor } from '../lib/articles';

function ArticleCard({ article, index }) {
  const color = getCategoryColor(article.category);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.07 }}
      className="group bg-white rounded-3xl border border-soft-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {article.image && (
        <div className="relative h-44 overflow-hidden">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-300 md:group-hover:scale-[1.03]" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(255,255,255,0.98))' }} />
          <span className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full text-white shadow"
            style={{ background: color }}>{article.category}</span>
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <h2 className="font-bold text-graphite text-base leading-snug mb-2 line-clamp-2">{article.title}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4 line-clamp-3">{article.excerpt}</p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />{article.readTime}
          </span>
          <Link to={`/tudastar/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl transition-all hover:text-white"
            style={{ color, border: `1.5px solid ${color}` }}
            onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = color; }}>
            Elolvasom <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Tudastar() {
  const [active, setActive] = useState('Összes');
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.title = 'Tudástár | Digitális TudásTér';
  }, []);

  const filtered = articles.filter(a => {
    const matchCat = active === 'Összes' || a.category === active;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase()) || a.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 60%, #2D0F50 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }} />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
            className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F97316, #7C3AED)' }}>
            <BookOpen className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-4">
            Tudástár
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/70 mb-3 max-w-2xl mx-auto font-medium">
            Érthető digitális útmutatók kezdőknek, újrakezdőknek és vállalkozóknak.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="text-base text-white/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            Gyakorlati cikkek AI-ról, Google-eszközökről, Canváról, weboldalakról, webshopokról és digitális vállalkozói alapokról - egyszerűen, emberi nyelven, valódi vállalkozói helyzetekre építve.
          </motion.p>
          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/65" />
            <input
              type="text"
              placeholder="Cikk keresése..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-white placeholder-white/40 outline-none text-base"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white/90 backdrop-blur-lg border-b border-soft-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap"
                style={active === cat
                  ? { background: '#F97316', color: '#fff', boxShadow: '0 2px 12px rgba(249,115,22,0.3)' }
                  : { background: '#fff', color: '#7C3AED', border: '1.5px solid #7C3AED' }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles grid */}
      <section className="py-14 px-4 bg-sandstone min-h-screen">
        <div className="max-w-7xl mx-auto">
          {filtered.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground mb-6">{filtered.length} cikk</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((a, i) => <ArticleCard key={a.id} article={a} index={i} />)}
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Nincs találat a keresési feltételekre.</p>
              <button onClick={() => { setSearch(''); setActive('Összes'); }}
                className="mt-4 text-pulse-orange font-semibold text-sm underline underline-offset-2">
                Összes cikk mutatása
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 text-center" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Nemcsak olvasnál, hanem tanulnál is?</h2>
        <p className="text-white/60 max-w-xl mx-auto mb-8">A Digitális TudásTér tanfolyamain személyes segítséggel, lépésről lépésre sajátítod el a digitális eszközöket.</p>
        <Link to="/tanfolyamok"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base"
          style={{ background: '#F97316', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
          Megnézem a tanfolyamokat <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}