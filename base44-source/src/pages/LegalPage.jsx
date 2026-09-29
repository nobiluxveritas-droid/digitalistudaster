import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { FileText, AlertTriangle } from 'lucide-react';
import SectionWrapper from '../components/shared/SectionWrapper';

const legalPages = {
  '/aszf': { title: 'Általános Szerződési Feltételek', desc: 'A Digitális TudásTér szolgáltatásainak igénybevételére vonatkozó általános feltételek.' },
  '/adatkezeles': { title: 'Adatkezelési tájékoztató', desc: 'A személyes adatok kezelésével kapcsolatos információk.' },
  '/impresszum': { title: 'Impresszum', desc: 'A Digitális TudásTér üzemeltetőjének adatai.' },
  '/cookie-tajekoztato': { title: 'Cookie (süti) tájékoztató', desc: 'Tájékoztatás a weboldalon használt sütikről.' },
  '/elallas': { title: 'Elállási / felmondási jog', desc: 'Az elállási és felmondási jogra vonatkozó tájékoztató.' },
  '/fizetes-szamlazas': { title: 'Fizetés és számlázás', desc: 'Fizetési módokra és számlázásra vonatkozó információk.' },
  '/panaszkezeles': { title: 'Panaszkezelés', desc: 'Panaszkezelési eljárásra vonatkozó tájékoztató.' },
};

export default function LegalPage() {
  const location = useLocation();
  const page = legalPages[location.pathname] || { title: 'Jogi tájékoztató', desc: '' };

  useEffect(() => {
    if (location.pathname === '/aszf') {
      document.title = 'Általános Szerződési Feltételek | Digitális TudásTér';
    } else {
      document.title = `${page.title} | Digitális TudásTér`;
    }
  }, [location.pathname, page.title]);

  return (
    <div>
      <section className="bg-gradient-to-br from-warm-pearl via-sandstone to-warm-pearl pt-12 pb-8 md:pt-20 md:pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-deep-purple mb-4">
            {page.title}
          </motion.h1>
          <p className="text-muted-foreground">{page.desc}</p>
        </div>
      </section>

      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-bold text-amber-800 mb-1">Placeholder tartalom</h3>
              <p className="text-sm text-amber-700">
                Ez a dokumentum sablon jellegű placeholder szöveg. A véglegesítéshez jogi szakértő bevonása és ellenőrzése szükséges.
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-2xl border border-soft-border p-8 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-deep-purple mb-3">1. Általános rendelkezések</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A Digitális TudásTér (digitalistudaster.hu) szolgáltatásait Bartos Balázs egyéni vállalkozó üzemelteti. A jelen dokumentum a szolgáltatás igénybevételének feltételeit tartalmazza.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-deep-purple mb-3">2. Szolgáltató adatai</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Név: Bartos Balázs<br />
                  E-mail: info@digitalistudaster.hu<br />
                  Weboldal: digitalistudaster.hu<br />
                  <em>(További adatok véglegesítés után kerülnek ide.)</em>
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-deep-purple mb-3">3. A szolgáltatás leírása</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A Digitális TudásTér digitális oktatási tanfolyamokat, konzultációs szolgáltatásokat, weboldal- és webshopkészítési szolgáltatásokat, valamint AI képzéseket és automatizációs tanácsadást nyújt.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-deep-purple mb-3">4. További fejezetek</h2>
                <p className="text-muted-foreground leading-relaxed italic">
                  A dokumentum további fejezetei a véglegesítés során kerülnek kidolgozásra. Kérjük, a jogi dokumentum véglegesítése előtt keresse jogi szakértőjét.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}