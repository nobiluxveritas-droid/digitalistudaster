import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import FAQSection from '../components/shared/FAQSection';
import CTASection from '../components/shared/CTASection';

const faqItems = [
  { question: 'Teljesen kezdőként is jöhetek?', answer: 'Igen, sőt - leginkább nekik fejlesztettük ezt a rendszert. Nem kell előzetes tudás, türelmesen, lépésről lépésre haladunk.' },
  { question: 'Online vagy személyes a képzés?', answer: 'Mindkettő lehetséges. Online: videóhíváson keresztül, saját időbeosztásban. Személyes: egyeztetés alapján, helyszínen.' },
  { question: 'Kell előzetes technikai tudás?', answer: 'Nem. Az összes képzésünk a nulláról indul, és mindig a te tempódhoz igazodunk.' },
  { question: 'Weboldalt is készítetek?', answer: 'Igen. WordPress, Elementor, Wix és WooCommerce alapon. Az átadás oktatással együtt történik.' },
  { question: 'Webshopot is készítetek?', answer: 'Igen. UNAS, Shoprenter és WooCommerce platformokon. Adminfelület betanítással együtt.' },
  { question: 'Megtanítjátok kezelni is a weboldalt?', answer: 'Igen - ez az egyik legfontosabb részünk. Nem hagyunk magadra a rendszerrel.' },
  { question: 'AI automatizációhoz kell technikai tudás?', answer: 'Nem feltétlenül. Először felmérjük, hol tudsz időt és pénzt spórolni - és utána tervezzük meg a megoldást.' },
  { question: 'Cégeknek is van segítség?', answer: 'Igen. AI automatizáció cégeknek: audit, rendszertervezés, bevezetés, betanítás.' },
  { question: 'Mennyi idő alatt készül el a weboldal?', answer: 'Egy egyszerűbb weboldal 2–3 hét, egy összetettebb 4–6 hét. Pontos határidőt az igények alapján adunk.' },
  { question: 'Hogyan történik a fizetés?', answer: 'Előleg + végszámla rendszerben dolgozunk. Számlát minden esetben adunk.' },
  { question: 'Van garancia a munkára?', answer: 'Igen. 30 napos utókövetési időszak minden fejlesztési munkához jár.' },
  { question: 'Hogy kezdjük el az együttműködést?', answer: 'Egy rövid konzultációval - ingyenesen. Megbeszéljük az igényeket, és konkrét javaslattal jövünk vissza.' },
];

export default function FAQ() {
  useEffect(() => {
    document.title = 'Gyakran Ismételt Kérdések | Digitális TudásTér';
  }, []);

  return (
    <div>
      <section className="pt-12 pb-12 md:pt-20 md:pb-16 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4">
            Gyakran ismételt kérdések
          </motion.h1>
          <p className="text-lg text-white/70">
            Válaszok a leggyakrabban felmerülő kérdésekre.
          </p>
        </div>
      </section>

      <FAQSection items={faqItems} />

      <CTASection
        title="Nem találtad a választ?"
        subtitle="Írj nekünk, és hamarosan válaszolunk."
        buttons={[
          { label: 'Kapcsolat', to: '/kapcsolat' },
          { label: 'Konzultációt kérek', to: '/konzultacio' },
        ]}
      />
    </div>
  );
}