import React, { useEffect } from 'react';
import LegalLayout from './LegalLayout';

export default function Adatkezeles() {
  useEffect(() => { document.title = 'Adatkezelési tájékoztató | Digitális TudásTér'; }, []);
  return (
    <LegalLayout
      title="Adatkezelési tájékoztató"
      desc="A személyes adatok kezelésével kapcsolatos részletes tájékoztatás."
      date="Hatályos: 2026. június 5."
    >
      <Section title="1. Az Adatkezelő adatai">
        <Table rows={[
          ['Adatkezelő neve', 'NobiLux Veritas Bt.'],
          ['Márkanév', 'Digitális TudásTér'],
          ['Weboldal', 'www.digitalistudaster.hu'],
          ['Székhely', '2458 Kulcs, Ifjúság utca 32.'],
          ['Adószám', '20999689-1-07'],
          ['Cégjegyzékszám', '07-06-016875'],
          ['Kapcsolattartó', 'Bartos Balázs'],
          ['E-mail', 'info@digitalistudaster.hu'],
          ['Telefonszám', '+36 30 159 5952'],
        ]} />
      </Section>

      <Section title="2. A Digitális TudásTér tevékenysége">
        <p>A Digitális TudásTér digitális oktatással, online és személyes képzésekkel, tanfolyamokkal, konzultációkkal, weboldal- és webshopkészítési szolgáltatásokkal, valamint digitális vállalkozásfejlesztési szolgáltatásokkal foglalkozik.</p>
      </Section>

      <Section title="3. A weboldal működésében részt vevő főbb szolgáltatók">
        <SubSection title="3.1. Weboldal / alkalmazás platform – Base44, Inc.">
          <p>A Digitális TudásTér weboldala Base44 platformon működik. A Base44 a weboldal technikai működtetésében, alkalmazáslogikájában és az adatok továbbításában működhet közre.</p>
        </SubSection>
        <SubSection title="3.2. Domainszolgáltató – BlazeArts Kft. / Forpsi">
          <Table rows={[['Székhely', '1096 Budapest, Thaly Kálmán utca 39.'], ['Adószám', '12539833-2-43'], ['E-mail', 'info@forpsi.hu']]} />
        </SubSection>
        <SubSection title="3.3. CRM és ügyféladat-kezelő – HubSpot">
          <p>Az érdeklődői, vásárlói és ügyféladatok elsődlegesen HubSpot rendszerben kerülnek tárolásra és kezelésre.</p>
        </SubSection>
        <SubSection title="3.4. E-mail küldési szolgáltató – Resend / Plus Five Five, Inc.">
          <p>Tranzakciós és automatizált e-mailek küldésére a Resend szolgáltatás kerül alkalmazásra.</p>
        </SubSection>
        <SubSection title="3.5. Számlázási szolgáltató – Billingo Technologies Zrt.">
          <Table rows={[['Székhely', '1133 Budapest, Árbóc utca 6. I. emelet'], ['Adószám', '27926309-2-41'], ['Weboldal', 'billingo.hu']]} />
        </SubSection>
        <SubSection title="3.6. Online fizetési szolgáltató – Stripe / Viva">
          <p>Jelenleg Stripe fizetési rendszert használ a weboldal. Később Viva / VivaWallet fizetési megoldás is bevezetésre kerülhet.</p>
        </SubSection>
        <SubSection title="3.7. Cookie-hozzájárulás kezelése">
          <p>A cookie-hozzájárulások kezelésére egyedi, GDPR-kompatibilis megoldás kerül alkalmazásra, amely Google Consent Mode v2 integrációt tartalmaz.</p>
        </SubSection>
      </Section>

      <Section title="4. A kezelt személyes adatok főbb körei">
        <ul>
          <li>Név, e-mail-cím, telefonszám</li>
          <li>Számlázási név, cím, adószám (céges vásárlásnál)</li>
          <li>Megrendelt tanfolyam vagy szolgáltatás adatai, fizetési státusz</li>
          <li>Kapcsolatfelvételi vagy ajánlatkérő üzenet tartalma</li>
          <li>Hírlevél-feliratkozás és marketing-hozzájárulások</li>
          <li>Technikai adatok: IP-cím, böngészőtípus, eszközadatok, cookie-azonosítók</li>
          <li>Weboldalhasználati adatok</li>
        </ul>
      </Section>

      <Section title="5. Adatkezelési célok és jogalapok">
        <div className="overflow-x-auto rounded-xl border border-soft-border mb-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-deep-purple/10">
                <th className="px-4 py-2.5 text-left font-semibold text-deep-purple">Cél</th>
                <th className="px-4 py-2.5 text-left font-semibold text-deep-purple">Jogalap</th>
                <th className="px-4 py-2.5 text-left font-semibold text-deep-purple">Időtartam</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Weboldal technikai működése', 'Jogos érdek (GDPR 6. cikk f)', 'Szükséges ideig'],
                ['Kapcsolatfelvétel, ajánlatkérés', 'Szerződéskötést megelőző lépés / jogos érdek', '1 év'],
                ['Vásárlás teljesítése', 'Szerződés teljesítése (GDPR 6. cikk b)', 'Szükséges ideig'],
                ['Számlázás', 'Jogi kötelezettség (GDPR 6. cikk c)', '8 év'],
                ['Hírlevél, marketing', 'Hozzájárulás (GDPR 6. cikk a)', 'Leiratkozásig'],
                ['Statisztikai cookie-k', 'Hozzájárulás (GDPR 6. cikk a)', 'Cookie típusától függően'],
                ['Marketing cookie-k', 'Hozzájárulás (GDPR 6. cikk a)', 'Cookie típusától függően'],
              ].map(([cel, jogalap, ido], i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-sandstone/50' : 'bg-white'}>
                  <td className="px-4 py-2.5 text-graphite font-medium">{cel}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{jogalap}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{ido}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="6. Cookie-k és hozzájáruláskezelés">
        <p>A Digitális TudásTér weboldal cookie-kat (sütiket) használhat. A cookie-k főbb kategóriái:</p>
        <ul>
          <li><strong>Szükséges cookie-k:</strong> a weboldal alapvető működéséhez szükségesek, hozzájárulás nem szükséges.</li>
          <li><strong>Statisztikai cookie-k (pl. Google Analytics 4):</strong> hozzájárulás szükséges.</li>
          <li><strong>Marketing cookie-k (pl. Google Ads, Meta Pixel):</strong> hozzájárulás szükséges.</li>
        </ul>
        <p><strong>Google Consent Mode v2:</strong> az ad_storage, analytics_storage, ad_user_data és ad_personalization értékek alapértelmezetten „denied" állapotban vannak, és csak az érintett hozzájárulása esetén váltanak „granted" állapotra.</p>
      </Section>

      <Section title="7. Személyes adatok címzettjei">
        <Table rows={[
          ['Base44, Inc.', 'Weboldal technikai platform'],
          ['HubSpot', 'CRM, ügyféladat-kezelés, marketing-automatizmusok'],
          ['Resend / Plus Five Five, Inc.', 'Tranzakciós és automatizált e-mailek'],
          ['BlazeArts Kft. / Forpsi', 'Domainszolgáltatás'],
          ['Billingo Technologies Zrt.', 'Online számlázás'],
          ['Stripe', 'Online fizetés'],
          ['Viva / VivaWallet', 'Online fizetés (tervezett)'],
          ['Google Ireland Ltd.', 'Analytics, Ads, Consent Mode'],
          ['Meta Platforms Ireland Ltd.', 'Meta Pixel, remarketing'],
        ]} />
      </Section>

      <Section title="8. Adattovábbítás harmadik országba">
        <p>Egyes szolgáltatók (Base44, HubSpot, Resend, Stripe, Google, Meta) esetében előfordulhat, hogy az adatok az EGT-n kívüli országba kerülnek továbbításra. Ilyen esetben az adattovábbítás megfelelő jogi garanciák (Standard Contractual Clauses, Data Privacy Framework, adatfeldolgozói megállapodás) mellett történik.</p>
      </Section>

      <Section title="9. Az érintettek jogai">
        <ul>
          <li>Hozzáféréshez való jog</li>
          <li>Helyesbítéshez való jog</li>
          <li>Törléshez (elfeledtetéshez) való jog</li>
          <li>Adatkezelés korlátozásához való jog</li>
          <li>Adathordozhatósághoz való jog</li>
          <li>Tiltakozáshoz való jog</li>
          <li>Hozzájárulás visszavonásának joga</li>
          <li>Panasztétel joga a felügyeleti hatóságnál</li>
        </ul>
        <p>Kérelmét az <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a> e-mail-címre küldheti. Az Adatkezelő a kérelmeket legkésőbb 30 napon belül megválaszolja.</p>
      </Section>

      <Section title="10. Jogorvoslati lehetőségek">
        <p>Panasz benyújtható a Nemzeti Adatvédelmi és Információszabadság Hatósághoz:</p>
        <Table rows={[
          ['Cím', '1055 Budapest, Falk Miksa utca 9–11.'],
          ['E-mail', 'ugyfelszolgalat@naih.hu'],
          ['Telefon', '+36 1 391 1400'],
          ['Weboldal', 'naih.hu'],
        ]} />
      </Section>

      <Section title="11. A tájékoztató módosítása">
        <p>Az Adatkezelő fenntartja a jogot a jelen tájékoztató módosítására. A módosított tájékoztató a weboldalon történő közzétételével lép hatályba.</p>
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
    <div className="mb-4 ml-2">
      <h3 className="text-base font-semibold text-graphite mb-2">{title}</h3>
      <div className="space-y-2 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
function Table({ rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-soft-border mb-3">
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([key, val], i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-sandstone/50' : 'bg-white'}>
              <td className="px-4 py-2.5 font-semibold text-graphite w-2/5">{key}</td>
              <td className="px-4 py-2.5 text-muted-foreground">{val}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}