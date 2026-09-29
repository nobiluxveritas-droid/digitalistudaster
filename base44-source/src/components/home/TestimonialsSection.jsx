import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Takács Kornélia',
    initials: 'TK',
    text: 'A Google gyorstalpaló nagyszerű lehetőséget adott új ismeretek megszerzésére. Ajánlom mindazoknak a felhasználóknak, akik szeretnék megismerni az alkalmazásokat, illetve azoknak is, akik át szeretnék ismételni a használatukat.',
    rating: 5,
    wide: false,
  },
  {
    id: 2,
    name: 'Szeghőné Gábor Valéria',
    initials: 'SV',
    text: 'Nagyon örültem a Google gyorstalpaló tanfolyamnak. Sok dolog a helyére került, most már bátrabban és magabiztosabban használom a rendszert.',
    rating: 5,
    wide: false,
  },
  {
    id: 3,
    name: 'Kusz Mária, 67 éves',
    initials: 'KM',
    text: 'Balázs türelmes informatikai előadó, minden műveletet alapos részletességgel magyaráz el.\n\nJó szívvel ajánlom minden korosztályban, minden tanulni vágyónak.',
    rating: 5,
    wide: false,
  },
  {
    id: 4,
    name: 'Bolgár Ágnes',
    initials: 'BÁ',
    text: 'Hihetetlenül hasznos volt számomra a tanfolyam! Bár napi szinten használom a Google szolgáltatásait, a képzés során rengeteg új funkcióval és praktikus tippel ismerkedtem meg, amelyek jelentősen megkönnyítik a munkámat és a magánéleti szervezést is.\n\nBalázs felkészült, segítőkész és érthetően magyaráz, minden kérdésre türelmesen válaszolt. Az anyag felépítése logikus, a példák pedig azonnal alkalmazhatók a gyakorlatban.\n\nMindenkinek ajánlom, aki szeretné kihasználni a Google-ben rejlő lehetőségeket - akár teljesen kezdő, akár haladó felhasználóként!',
    rating: 5,
    wide: true,
  },
  {
    id: 5,
    name: 'Fehér Zoltánné Éva',
    initials: 'FÉ',
    text: 'Köszönöm szépen, hogy idődet és tudásodat adtad nekünk, hogy tanítottál bennünket, hogyan használjuk egyszerűbben, könnyebben a programokat.\n\nA tanításod által fejlődtem én is, hiszen megmutattál sok olyan dolgot, amit nem tudtam.',
    rating: 5,
    wide: false,
  },
];

function Stars({ count = 5, interactive = false, value = 0, onChange }) {
  const [hovered, setHovered] = useState(0);
  if (!interactive) {
    return (
      <div className="flex gap-0.5">
        {Array.from({ length: count }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#FBBC04] text-[#FBBC04]" />
        ))}
      </div>
    );
  }
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <button key={i} type="button"
          onMouseEnter={() => setHovered(i + 1)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange && onChange(i + 1)}
          className="transition-transform hover:scale-110 focus:outline-none">
          <Star className={`w-8 h-8 transition-colors ${(hovered || value) > i ? 'fill-[#FBBC04] text-[#FBBC04]' : 'text-soft-border'}`} />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className={`bg-white rounded-2xl border border-soft-border p-6 md:p-7 flex flex-col gap-4 shadow-sm hover:shadow-md transition-all duration-300 ${review.wide ? 'sm:col-span-2' : ''}`}
    >
      {/* Quote icon + stars */}
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(249,115,22,0.1))' }}>
          <Quote className="w-5 h-5" style={{ color: '#7C3AED' }} />
        </div>
        <Stars count={review.rating} />
      </div>

      {/* Text */}
      <div className="flex-1">
        {review.text.split('\n\n').map((para, i) => (
          <p key={i} className={`text-[15px] text-graphite leading-[1.75] ${i > 0 ? 'mt-3' : ''}`}>
            {para}
          </p>
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-soft-border">
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-white text-sm"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #F97316)' }}>
          {review.initials}
        </div>
        <p className="font-semibold text-graphite text-sm">{review.name}</p>
      </div>
    </motion.div>
  );
}

function RatingForm() {
  const [stars, setStars] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (stars === 0 || !comment.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto text-center py-10">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-black text-graphite mb-2">Köszönjük az értékelést!</h3>
        <p className="text-muted-foreground text-sm">Visszajelzésed sokat jelent nekünk.</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-xl mx-auto bg-white rounded-2xl border border-soft-border p-7 shadow-sm">
      <h3 className="font-black text-graphite text-lg mb-1">Adj te is értékelést!</h3>
      <p className="text-muted-foreground text-sm mb-6">Tapasztalatod segít másoknak is a döntésben.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-graphite mb-2">Értékelésed</label>
          <Stars interactive value={stars} onChange={setStars} />
          {stars > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              {['', 'Szegény', 'Elfogadható', 'Jó', 'Nagyon jó', 'Kiváló!'][stars]}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-graphite mb-1.5">Neved <span className="text-muted-foreground font-normal">(opcionális)</span></label>
          <input type="text" value={name} onChange={e => setName(e.target.value)}
            placeholder="Pl. Kovács Mária"
            className="w-full border border-soft-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange" />
        </div>

        <div>
          <label className="block text-sm font-semibold text-graphite mb-1.5">Véleményed <span className="text-red-500">*</span></label>
          <textarea value={comment} onChange={e => setComment(e.target.value)}
            placeholder="Írd le, milyen volt a tapasztalatod..."
            rows={4}
            className="w-full border border-soft-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange resize-none" />
        </div>

        <button type="submit"
          disabled={stars === 0 || !comment.trim()}
          className="w-full py-3.5 rounded-xl text-white font-bold text-sm transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #F97316)', boxShadow: stars > 0 && comment.trim() ? '0 4px 20px rgba(249,115,22,0.35)' : 'none' }}>
          Értékelés küldése →
        </button>
      </form>
    </motion.div>
  );
}

export default function TestimonialsSection({ compact = false }) {
  // Separate wide and normal cards for layout
  const normalCards = reviews.filter(r => !r.wide);
  const wideCard = reviews.find(r => r.wide);

  return (
    <section className={`${compact ? 'py-16' : 'py-20 md:py-28'} px-4 sm:px-6 lg:px-8 bg-sandstone`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#7C3AED' }}>
            Visszajelzések
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-graphite mb-3">Rólunk mondták</h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
            Ők már megtapasztalták, hogy a digitális világ érthetőbb, mint elsőre tűnik.
          </p>
          {/* Stars summary */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FBBC04] text-[#FBBC04]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-graphite">5.0</span>
            <span className="text-muted-foreground text-sm">· 5 értékelés</span>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {/* First 3 normal cards */}
          {normalCards.slice(0, 3).map((r, i) => (
            <ReviewCard key={r.id} review={r} index={i} />
          ))}
          {/* Wide card (Bolgár Ágnes) + last normal card */}
          <ReviewCard key={wideCard.id} review={wideCard} index={3} />
          {normalCards.slice(3).map((r, i) => (
            <ReviewCard key={r.id} review={r} index={4 + i} />
          ))}
        </div>


      </div>
    </section>
  );
}