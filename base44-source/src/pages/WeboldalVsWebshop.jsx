import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight, Copy, Facebook, Linkedin, Mail, Share2 } from 'lucide-react';

export default function WeboldalVsWebshop() {
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    document.title = 'Weblap vagy webshop? Mi a különbség, és melyik kell neked? | Digitális TudásTér';
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const trackCTA = (ctaId, location) => {
    window.dispatchEvent(new CustomEvent('cta-click', { 
      detail: { ctaId, location, url: window.location.href } 
    }));
  };

  const shareButtons = [
    {
      icon: Facebook,
      label: 'Facebook',
      onClick: () => {
        const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
        window.open(url, 'facebook-share', 'width=580,height=296');
      }
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      onClick: () => {
        const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
        window.open(url, 'linkedin-share', 'width=550,height=435');
      }
    },
    {
      icon: Mail,
      label: 'E-mail',
      onClick: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent('Érdemes elolvasni: Weblap vagy webshop?')}&body=${encodeURIComponent(window.location.href)}`;
      }
    },
    {
      icon: Copy,
      label: copied ? 'Másolva!' : 'Link másolása',
      onClick: copyToClipboard
    }
  ];

  return (
    <div className="bg-white">
      {/* ── HERO SZEKCIÓ ─────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 40%, #1E0D35 70%, #0A1628 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', filter: 'blur(50px)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 text-white/60 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Kezdőoldal</Link>
            <span>/</span>
            <Link to="/weboldal-keszites" className="hover:text-white transition-colors">Weboldal készítés</Link>
            <span>/</span>
            <span className="text-white">Weblap vagy webshop?</span>
          </div>

          {/* Cím */}
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Weblap vagy webshop?
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-10 max-w-2xl leading-relaxed">
            Nem mindegy, hogy bemutatkozol vagy eladni akarsz. Gyakorlati útmutató vállalkozóknak: mikor kell weblap, mikor webshop, mire figyelj döntés előtt, és hogyan kérj ajánlatot.
          </motion.p>

          {/* CTA Gombok */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 max-w-2xl">
            <a href="https://digitalistudaster.hu/latvanyterves-arajanlat"
              onClick={() => trackCTA('weblap-ajanlat-48h', 'hero')}
              data-cta="weblap-ajanlat-48h"
              data-location="hero"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-deep-purple to-deep-purple/80 hover:from-deep-purple/90 hover:to-deep-purple transition-all shadow-lg">
              Kérek látványterves weblap ajánlatot
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="https://digitalistudaster.hu/webshop-kerdoiv"
              onClick={() => trackCTA('webshop-kerdoiv-72h', 'hero')}
              data-cta="webshop-kerdoiv-72h"
              data-location="hero"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-pulse-orange to-pulse-orange/80 hover:from-pulse-orange/90 hover:to-pulse-orange transition-all shadow-lg">
              Kitöltöm a webshop kérdőívet
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Zusatzinfo */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 mt-8 text-white/70 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-pulse-orange"></div>
              <span>Ajánlat 48 órán belül</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-pulse-orange"></div>
              <span>Ajánlat 72 órán belül</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HERO KÉP ─────────────────────────────────────────── */}
      <section className="py-12 px-4 bg-warm-pearl">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <img 
              src="https://media.base44.com/images/public/69fafd4eb57d3861ab537352/015ed3520_ChatGPTImage2026jun2222_00_56.png"
              alt="Weblap és webshop közötti különbség digitális összehasonlítás"
              className="w-full h-auto rounded-3xl shadow-2xl border border-soft-border"
            />
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto prose prose-lg max-w-none">

          {/* Intro */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="text-lg text-graphite leading-relaxed mb-6">
              Sokan úgy indulnak neki az online jelenlétnek, hogy „kellene egy weboldal". Aztán menet közben kiderül, hogy inkább webshop kellene. Vagy fordítva: webshopot kérnek, pedig valójában egy jól felépített, bizalomépítő weboldal hozná nekik az érdeklődőket.
            </p>

            <p className="text-lg text-graphite leading-relaxed mb-8">
              A különbség egyszerű:
            </p>
          </motion.div>

          {/* Kiemelt idézetdoboz */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="my-12 p-8 rounded-2xl border-l-4 border-pulse-orange bg-orange-50">
            <p className="text-xl font-bold text-graphite italic">
              „A weblap bemutat, bizalmat épít és érdeklődőt hoz. A webshop terméket ad el, rendelést kezel és fizetést bonyolít."
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="text-base text-graphite/70 mb-8">
              <strong>Vagy még rövidebben:</strong>
            </p>
            <p className="text-lg text-graphite font-semibold mb-2">
              A weblap digitális értékesítő.
            </p>
            <p className="text-lg text-graphite font-semibold mb-8">
              A webshop digitális pénztár és bolt egyben.
            </p>
            <p className="text-base text-graphite/70 mb-12">
              És itt nem csak technikai különbségről van szó. Ez üzleti döntés.
            </p>
          </motion.div>

          {/* Mi az a weblap? */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black text-graphite mb-6">Mi az a weblap?</h2>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              A weblap célja, hogy a látogató megértse, ki vagy, mit kínálsz, miért bízhat benned, és hogyan tud veled kapcsolatba lépni.
            </p>

            <p className="text-base text-graphite/80 leading-relaxed mb-8">
              Egy jó weboldal nem csak „szép bemutatkozás". Hanem egy tudatosan felépített bizalomépítő rendszer.
            </p>

            <p className="text-sm font-semibold text-graphite/60 mb-4">Ideális lehet például:</p>
            <ul className="list-none space-y-2 mb-8 text-base text-graphite/80">
              {[
                'szolgáltatóknak',
                'tanácsadóknak',
                'oktatóknak',
                'coachoknak',
                'szépségipari szakembereknek',
                'orvosoknak, terapeutáknak',
                'ügyvédeknek, könyvelőknek',
                'helyi vállalkozásoknak',
                'kreatív szakembereknek',
                'cégeknek, akik ajánlatkérést szeretnének'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-deep-purple"></span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-12">
              <p className="text-base text-blue-900">
                <strong>Egy jó weblap végén a látogató ezt érzi:</strong>
              </p>
              <p className="text-lg text-blue-900 italic mt-2">
                „Értem, mit kínálsz. Megbízom benned. Kérek ajánlatot."
              </p>
            </div>
          </motion.div>

          {/* Weblapos kép */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="my-12">
            <img 
              src="https://media.base44.com/images/public/69fafd4eb57d3861ab537352/015ed3520_ChatGPTImage2026jun2222_00_56.png"
              alt="Modern céges weblap szolgáltatóknak és vállalkozóknak"
              className="w-full h-auto rounded-3xl shadow-2xl border border-soft-border"
            />
          </motion.div>

          {/* Mi az a webshop? */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black text-graphite mb-6">Mi az a webshop?</h2>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              A webshop célja, hogy a látogató kiválasszon egy terméket, kosárba tegye, kifizesse, majd megkapja a rendelés visszaigazolását.
            </p>

            <p className="text-base text-graphite/80 leading-relaxed mb-8">
              Ez már nem csak bemutatkozás, hanem teljes vásárlási folyamat.
            </p>

            <p className="text-sm font-semibold text-graphite/60 mb-4">Webshopra lehet szüksége például:</p>
            <ul className="list-none space-y-2 mb-8 text-base text-graphite/80">
              {[
                'kiskereskedőknek',
                'kézműves vállalkozóknak',
                'ruházati, szépségápolási vagy lakberendezési márkáknak',
                'játék-, ajándék- vagy hobbi termékeket árulóknak',
                'digitális termékeket értékesítőknek',
                'online tanfolyamokat, e-bookokat, sablonokat árulóknak',
                'fizikai boltoknak, akik online is értékesítenének'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-pulse-orange"></span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 mb-12">
              <p className="text-base text-orange-900">
                <strong>Egy jó webshop végén a látogató ezt érzi:</strong>
              </p>
              <p className="text-lg text-orange-900 italic mt-2">
                „Ez kell nekem. Biztonságosnak tűnik. Megveszem."
              </p>
            </div>
          </motion.div>

          {/* Webshopos kép */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="my-12">
            <img 
              src="https://media.base44.com/images/public/69fafd4eb57d3861ab537352/5f621051b_ChatGPTImage2026jun2222_01_12.png"
              alt="Modern webshop készítés online vásárlási folyamattal"
              className="w-full h-auto rounded-3xl shadow-2xl border border-soft-border"
            />
          </motion.div>

          {/* Fun Fact */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="my-12 p-8 rounded-2xl bg-gradient-to-br from-deep-purple/10 to-pulse-orange/10 border-2 border-deep-purple/30">
            <h3 className="text-2xl font-black text-graphite mb-4">💡 Fun fact</h3>
            <p className="text-lg text-graphite leading-relaxed mb-4">
              <strong>A vásárló nem mindig az ár miatt lép ki</strong>
            </p>
            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              Sokan azt hiszik, hogy a webshopban az ár a legfontosabb. Pedig rengeteg vásárlás nem az ár miatt szakad meg, hanem apró bizonytalanságok miatt.
            </p>
            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              Például:
            </p>
            <ul className="list-none space-y-2 mb-6 text-base text-graphite/80">
              {[
                'nem egyértelmű a szállítási díj',
                'nem látszik jól a kosár gomb',
                'túl hosszú a pénztár',
                'kevés a termékkép',
                'nincs elállási információ',
                'nem tűnik elég megbízhatónak az oldal'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="text-lg">❌</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-base text-graphite/80 italic">
              A vásárló agya ilyenkor nem gondolkodik sokat. Csak annyit mond: <strong>„Hmm… inkább majd később."</strong>
            </p>
            <p className="text-sm text-graphite/70 mt-4">
              A „majd később" pedig webshopnyelven gyakran azt jelenti: soha.
            </p>
          </motion.div>

          {/* Döntési segédlet */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black text-graphite mb-8 mt-12">Gyors döntési segédlet</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
              {/* Weblap kártya */}
              <div className="rounded-2xl border-2 border-deep-purple/30 bg-deep-purple/5 p-8">
                <h3 className="text-xl font-bold text-deep-purple mb-6">Weblap kell, ha…</h3>
                <ul className="space-y-3 text-sm text-graphite/80">
                  {[
                    'szolgáltatást kínálsz',
                    'bemutatkoznál',
                    'ajánlatkérést gyűjtenél',
                    'időpontfoglalást szeretnél',
                    'szakértői bizalmat építenél'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-deep-purple flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Webshop kártya */}
              <div className="rounded-2xl border-2 border-pulse-orange/30 bg-pulse-orange/5 p-8">
                <h3 className="text-xl font-bold text-pulse-orange mb-6">Webshop kell, ha…</h3>
                <ul className="space-y-3 text-sm text-graphite/80">
                  {[
                    'termékeket árulsz',
                    'kosárra van szükséged',
                    'online fizetést szeretnél',
                    'szállítást, készletet kezelnél',
                    'kuponokat, akciókat szeretnél'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-pulse-orange flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kombinált kártya */}
              <div className="rounded-2xl border-2 border-graphite/30 bg-graphite/5 p-8">
                <h3 className="text-xl font-bold text-graphite mb-6">Kombinált megoldás kell, ha…</h3>
                <ul className="space-y-3 text-sm text-graphite/80">
                  {[
                    'szolgáltatásod és terméked van',
                    'tanfolyamot árulsz',
                    'digitális anyagot értékesítesz',
                    'hosszú távon bővíthető rendszert szeretnél'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-graphite flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Döntési kép */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="my-12">
            <img 
              src="https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9c46829a5_ChatGPTImage2026jun2222_01_22.png"
              alt="Weblap vagy webshop döntési segédlet vállalkozóknak"
              className="w-full h-auto rounded-3xl shadow-2xl border border-soft-border"
            />
          </motion.div>

          {/* Mire figyelj */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black text-graphite mb-6 mt-12">Mire figyelj, mielőtt döntesz?</h2>

            <p className="text-base text-graphite/80 leading-relaxed mb-8">
              Mielőtt belevágsz, érdemes átgondolni néhány kérdést:
            </p>

            <div className="space-y-6 mb-12">
              {[
                {
                  q: 'Mit szeretnél, hogy a látogató tegyen?',
                  a: 'Hívjon fel? Kérjen ajánlatot? Vásároljon? Foglaljon időpontot?'
                },
                {
                  q: 'Van konkrét terméked?',
                  a: 'Ha igen, hány darab? Vannak kategóriák, méretek, színek, változatok?'
                },
                {
                  q: 'Kell online fizetés?',
                  a: 'Ha igen, akkor már webshopos vagy legalább webshop-szerű funkciókra lesz szükség.'
                },
                {
                  q: 'Kell szállítás vagy készletkezelés?',
                  a: 'Ha igen, azt már az elején érdemes rendszerben gondolkodva megtervezni.'
                },
                {
                  q: 'Honnan jönnek majd a látogatók?',
                  a: 'Google-ből, Facebookról, hirdetésből, ajánlásból? Nem mindegy, mert más oldalstruktúra kell egy hirdetéses kampányhoz, mint egy keresőből építkező oldalhoz.'
                }
              ].map((item, i) => (
                <div key={i} className="border-l-4 border-pulse-orange pl-6">
                  <p className="font-semibold text-graphite mb-2">{i + 1}. {item.q}</p>
                  <p className="text-graphite/70">{item.a}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA blokk közepén */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="my-16 p-10 rounded-3xl bg-gradient-to-br from-deep-purple/5 to-pulse-orange/5 border-2 border-deep-purple/20">
            <h3 className="text-2xl font-bold text-graphite mb-4">Nem vagy biztos benne, melyik kell?</h3>
            <p className="text-base text-graphite/80 mb-8">
              Ez teljesen normális. Nem neked kell elsőre tudnod, hogy milyen rendszer kell. Az a fontos, hogy az igényeid, céljaid és a vásárlói útvonal alapján jó irányba induljunk el.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://digitalistudaster.hu/latvanyterves-arajanlat"
                onClick={() => trackCTA('weblap-ajanlat-48h', 'middle')}
                data-cta="weblap-ajanlat-48h"
                data-location="middle"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-deep-purple hover:bg-deep-purple/90 transition-all shadow-lg flex-1">
                Kérek weblap ajánlatot
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="https://digitalistudaster.hu/webshop-kerdoiv"
                onClick={() => trackCTA('webshop-kerdoiv-72h', 'middle')}
                data-cta="webshop-kerdoiv-72h"
                data-location="middle"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-pulse-orange hover:bg-pulse-orange/90 transition-all shadow-lg flex-1">
                Kitöltöm a webshop kérdőívet
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Pszichomarketing */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black text-graphite mb-6 mt-12">Pszichomarketing: nem az oldalnak kell tetszenie</h2>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              A jó weboldal és webshop nem csak szép. Hanem döntést segít.
            </p>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              A látogató fejében ezek a kérdések futnak:
            </p>

            <ul className="list-none space-y-3 mb-8 text-base text-graphite/80">
              {[
                'Jó helyen járok?',
                'Értem, mit kapok?',
                'Megbízhatok benne?',
                'Nekem szól ez?',
                'Mi a következő lépés?',
                'Nem fogok rosszul járni?'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-deep-purple"></span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-base text-graphite/80 leading-relaxed mb-2">
              <strong>Egy jó weblap ezekre válaszol.</strong>
            </p>
            <p className="text-base text-graphite/80 leading-relaxed mb-8">
              <strong>Egy jó webshop ezekre válaszol, plusz még azt is eléri, hogy a látogató végigmenjen a vásárlási folyamaton.</strong>
            </p>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              Ezért fontos a jó szöveg, a jó kép, a látható CTA, a bizalmi elemek, a mobilnézet, a gyors betöltés és az egyértelmű felépítés.
            </p>

            <div className="bg-deep-purple/10 border border-deep-purple/30 rounded-2xl p-6 mb-12">
              <p className="text-base text-graphite/80 italic">
                <strong>A látogató nem akar gondolkodni azon, hol kell kattintani. A látogató haladni akar.</strong>
              </p>
              <p className="text-base text-graphite/80 italic mt-3">
                <strong>A jó oldal pedig nem akadály, hanem útvonal.</strong>
              </p>
            </div>
          </motion.div>

          {/* Záró gondolat */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black text-graphite mb-6 mt-12">Záró gondolat</h2>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              A weblap és a webshop nem ugyanaz a műfaj.
            </p>

            <div className="bg-gradient-to-r from-deep-purple/10 to-pulse-orange/10 rounded-2xl p-8 mb-12">
              <p className="text-base text-graphite/80 mb-3">
                <strong>A weblap bizalmat épít.</strong>
              </p>
              <p className="text-base text-graphite/80 mb-8">
                <strong>A webshop vásárlást kezel.</strong>
              </p>
              <p className="text-base text-graphite/80">
                <strong>A legjobb döntés pedig mindig abból indul ki, hogy mit szeretnél elérni: érdeklődőt, ajánlatkérést, időpontfoglalást vagy online rendelést.</strong>
              </p>
            </div>

            <p className="text-base text-graphite/80 leading-relaxed mb-6">
              Ha ezt jól tisztázzuk, akkor nem csak szép oldal készül, hanem olyan digitális rendszer, ami dolgozik is.
            </p>

            <p className="text-base text-graphite/80 leading-relaxed mb-12 italic">
              És valljuk be: egy weboldal, ami csak dísznek van, olyan, mint egy futócipő a vitrinben. Jól néz ki, csak nem visz sehova.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BLOKK VÉGÉN ──────────────────────────────────── */}
      <section className="py-16 px-4 bg-warm-pearl">
        <div className="max-w-3xl mx-auto rounded-3xl bg-white shadow-lg p-10 border-2 border-soft-border">
          <h2 className="text-2xl font-bold text-graphite mb-4">Nem vagy biztos benne, melyik kell?</h2>
          <p className="text-base text-graphite/80 mb-8">
            Töltsd ki a megfelelő kérdőívet, és célok, funkciók, tartalom és üzleti logika alapján kapsz ajánlatot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://digitalistudaster.hu/latvanyterves-arajanlat"
              onClick={() => trackCTA('weblap-ajanlat-48h', 'bottom')}
              data-cta="weblap-ajanlat-48h"
              data-location="bottom"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-deep-purple hover:bg-deep-purple/90 transition-all shadow-lg flex-1">
              Kérek weblap ajánlatot
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="https://digitalistudaster.hu/webshop-kerdoiv"
              onClick={() => trackCTA('webshop-kerdoiv-72h', 'bottom')}
              data-cta="webshop-kerdoiv-72h"
              data-location="bottom"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-pulse-orange hover:bg-pulse-orange/90 transition-all shadow-lg flex-1">
              Kitöltöm a webshop kérdőívet
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-graphite/60 mt-4 text-center">
            💌 Ajánlat 48-72 órán belül
          </p>
        </div>
      </section>

      {/* ── MEGOSZTÁS ────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white border-t border-soft-border">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-graphite mb-8">Tetszett a cikk?</h3>
          <p className="text-base text-graphite/70 mb-8">
            Oszd meg olyan vállalkozóval, aki épp azon gondolkodik, hogy weboldalra vagy webshopra van szüksége.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {shareButtons.map((btn, i) => (
              <button
                key={i}
                onClick={btn.onClick}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-soft-border hover:border-pulse-orange bg-white hover:bg-orange-50 text-graphite hover:text-pulse-orange transition-all font-semibold text-sm">
                <btn.icon className="w-5 h-5" />
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}