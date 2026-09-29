import React, { useEffect } from 'react';
import LegalLayout from './LegalLayout';

export default function CookieTajekoztato() {
  useEffect(() => { document.title = 'Cookie tájékoztató | Digitális TudásTér'; }, []);
  return (
    <LegalLayout
      title="Cookie (süti) tájékoztató"
      desc="Tájékoztatás a Digitális TudásTér weboldalán használt sütikről."
      date="Hatályos: 2026. június 5."
    >
      <Section title="1. Mi az a cookie?">
        <p>A cookie (süti) olyan kis adatcsomag, amelyet a weboldal a látogató böngészőjében helyez el a weboldal működésének, használhatóságának, mérésének vagy marketingcélú működésének támogatására. A sütik egy része nem tartalmaz közvetlenül személyes adatot, más részük azonban egyedi azonosítót tartalmazhat.</p>
      </Section>

      <Section title="2. A weboldalon használt cookie kategóriák">
        <SubSection title="2.1. Szükséges (elengedhetetlen) cookie-k">
          <p>Ezek a cookie-k a weboldal alapvető működéséhez szükségesek. Ilyenek lehetnek például munkamenet-kezeléshez, biztonsági funkciókhoz, kosárkezeléshez vagy fizetési folyamat indításához kapcsolódó sütik.</p>
          <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 text-sm">
            <span className="font-semibold text-green-800">Jogalap:</span> <span className="text-green-700">Jogos érdek – hozzájárulás nem szükséges</span>
          </div>
        </SubSection>

        <SubSection title="2.2. Statisztikai (analitikai) cookie-k">
          <p>Ezek segítenek megérteni, hogy a látogatók hogyan használják a weboldalt. Ilyen eszköz lehet például a <strong>Google Analytics 4 (GA4)</strong>, amely az alábbi adatokat gyűjtheti: meglátogatott oldalak, látogatási időtartam, forgalmi forrás, eszköztípus.</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-sm">
            <span className="font-semibold text-amber-800">Jogalap:</span> <span className="text-amber-700">Hozzájárulás – a cookie bannerben adható meg</span>
          </div>
        </SubSection>

        <SubSection title="2.3. Marketing cookie-k">
          <p>Ezek a sütik hirdetési, remarketing, konverziómérési vagy személyre szabott hirdetési célokat szolgálhatnak. Ilyen eszközök lehetnek:</p>
          <ul>
            <li><strong>Google Ads</strong> – konverziómérés és remarketing</li>
            <li><strong>Meta Pixel</strong> – Facebook / Instagram remarketing és konverziókövető</li>
            <li>Egyéb remarketing mérőkódok</li>
          </ul>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-sm">
            <span className="font-semibold text-amber-800">Jogalap:</span> <span className="text-amber-700">Hozzájárulás – a cookie bannerben adható meg</span>
          </div>
        </SubSection>
      </Section>

      <Section title="3. Google Consent Mode v2">
        <p>A Digitális TudásTér alkalmazza a Google Consent Mode v2 működését, amely a látogató hozzájárulási döntése alapján szabályozza, hogy a Google szolgáltatásai milyen adatokat használhatnak.</p>
        <div className="overflow-x-auto rounded-xl border border-soft-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-deep-purple/10">
                <th className="px-4 py-2.5 text-left font-semibold text-deep-purple">Consent típus</th>
                <th className="px-4 py-2.5 text-left font-semibold text-deep-purple">Leírás</th>
                <th className="px-4 py-2.5 text-left font-semibold text-deep-purple">Alapértelmezett</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['analytics_storage', 'Statisztikai célú adattárolás (GA4)', 'denied'],
                ['ad_storage', 'Hirdetési célú adattárolás', 'denied'],
                ['ad_user_data', 'Felhasználói adatok Google részére hirdetési célból', 'denied'],
                ['ad_personalization', 'Személyre szabott hirdetések (remarketing)', 'denied'],
              ].map(([type, desc, def], i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-sandstone/50' : 'bg-white'}>
                  <td className="px-4 py-2.5 font-mono text-xs text-deep-purple font-semibold">{type}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{desc}</td>
                  <td className="px-4 py-2.5"><span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">{def}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm">Az elfogadás után a releváns értékek <span className="font-semibold text-green-700">granted</span> állapotra váltanak. Elutasítás esetén <span className="font-semibold text-red-700">denied</span> marad.</p>
      </Section>

      <Section title="4. Cookie-k kezelése és hozzájárulás">
        <p>Az oldal első látogatásakor egy cookie-hozzájárulási banner jelenik meg. A látogató:</p>
        <ul>
          <li>elfogadhatja az összes cookie-t (<strong>„Elfogadom"</strong> gomb),</li>
          <li>elutasíthatja a nem szükséges cookie-kat (<strong>„Elutasítom"</strong> gomb),</li>
          <li>vagy részletesen beállíthatja a preferenciáit (<strong>„Beállítások"</strong> gomb).</li>
        </ul>
        <p>A döntés a böngésző helyi tárolójában (localStorage) kerül mentésre, így az oldal újbóli betöltésekor nem kell újra dönteni. A döntés bármikor módosítható a lábléc „Cookie-beállítások" linkjére kattintva.</p>
      </Section>

      <Section title="5. Harmadik felek cookie-i">
        <p>A weboldalon harmadik felek által elhelyezett cookie-k is megjelenhetnek, amelyekre a Digitális TudásTér Adatkezelőjének korlátozott befolyása van. Ezekre az érintett felek saját adatvédelmi irányelvei vonatkoznak:</p>
        <ul>
          <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-pulse-orange hover:underline">Google adatvédelmi irányelvek</a></li>
          <li><a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-pulse-orange hover:underline">Meta / Facebook adatvédelmi irányelvek</a></li>
        </ul>
      </Section>

      <Section title="6. Kapcsolat">
        <p>Cookie-kkal kapcsolatos kérdéseivel forduljon hozzánk: <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a></p>
      </Section>
    </LegalLayout>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-deep-purple mb-3 pb-2 border-b border-soft-border">{title}</h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
function SubSection({ title, children }) {
  return (
    <div className="mb-5 ml-2">
      <h3 className="text-base font-semibold text-graphite mb-2">{title}</h3>
      <div className="space-y-2 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}