import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import LegalLayout from './LegalLayout';

export default function ASZF() {
  useEffect(() => { document.title = 'ÁSZF | Digitális TudásTér'; }, []);

  return (
    <LegalLayout
      title="Általános Szerződési Feltételek"
      desc="A Digitális TudásTér szolgáltatásainak igénybevételére vonatkozó általános feltételek."
      date="Hatályos: 2026. június 5."
    >
      <Section title="1. Preambulum">
        <p>Üdvözlünk a Digitális TudásTér weboldalán!</p>
        <p>Jelen Általános Szerződési Feltételek (ÁSZF) a Digitális TudásTér weboldalon keresztül elérhető tanfolyamokra, digitális képzésekre, konzultációkra, weboldal- és webshopkészítési szolgáltatásokra, valamint egyéb digitális szolgáltatásokra vonatkoznak.</p>
      </Section>

      <Section title="2. A Szolgáltató adatai">
        <Table rows={[
          ['Szolgáltató neve', 'NobiLux Veritas Szolgáltató Betéti Társaság'],
          ['Rövidített név', 'NobiLux Veritas Bt.'],
          ['Márkanév', 'Digitális TudásTér'],
          ['Székhely', '2458 Kulcs, Ifjúság utca 32.'],
          ['Cégjegyzékszám', '07-06-016875'],
          ['Adószám', '20999689-1-07'],
          ['Nyilvántartásba vevő hatóság', 'Székesfehérvári Törvényszék Cégbírósága'],
          ['Képviselő', 'Bartos Balázs'],
          ['E-mail', 'info@digitalistudaster.hu'],
          ['Telefonszám', '+36 30 159 5952'],
          ['Weboldal', 'www.digitalistudaster.hu'],
        ]} />
      </Section>

      <Section title="3. Technikai és külső szolgáltatók">
        <SubSection title="3.1. Weboldal platform">
          <Table rows={[['Szolgáltató', 'Base44, Inc.'], ['Weboldal', 'base44.com']]} />
        </SubSection>
        <SubSection title="3.2. Domainszolgáltató">
          <Table rows={[['Név', 'BlazeArts Kft. / Forpsi'], ['Székhely', '1096 Budapest, Thaly Kálmán utca 39.'], ['E-mail', 'info@forpsi.hu']]} />
        </SubSection>
        <SubSection title="3.3. Számlázási szolgáltató">
          <Table rows={[['Név', 'Billingo Technologies Zrt.'], ['Székhely', '1133 Budapest, Árbóc utca 6. I. emelet'], ['Adószám', '27926309-2-41']]} />
        </SubSection>
        <SubSection title="3.4. Fizetési szolgáltató">
          <p>A Digitális TudásTér jelenleg Stripe fizetési rendszert használ. Később Viva / VivaWallet is bevezetésre kerülhet.</p>
        </SubSection>
      </Section>

      <Section title="4. Fogalmak">
        <ul>
          <li><strong>Szolgáltató:</strong> NobiLux Veritas Bt., a Digitális TudásTér weboldal üzemeltetője.</li>
          <li><strong>Vásárló / Megrendelő / Résztvevő:</strong> az a természetes vagy jogi személy, aki a weboldalon keresztül tanfolyamot, konzultációt vagy egyéb szolgáltatást vásárol.</li>
          <li><strong>Fogyasztó:</strong> szakmája, önálló foglalkozása vagy üzleti tevékenysége körén kívül eljáró természetes személy.</li>
          <li><strong>Digitális tartalom:</strong> digitális formában előállított vagy szolgáltatott adat (videó, PDF, online tananyag stb.).</li>
          <li><strong>Digitális szolgáltatás:</strong> digitális környezetben teljesített szolgáltatás (online tanfolyam, konzultáció, webfejlesztés stb.).</li>
        </ul>
      </Section>

      <Section title="5. Vonatkozó jogszabályok">
        <ul>
          <li>2013. évi V. törvény a Polgári Törvénykönyvről</li>
          <li>1997. évi CLV. törvény a fogyasztóvédelemről</li>
          <li>2001. évi CVIII. törvény az elektronikus kereskedelmi szolgáltatásokról</li>
          <li>45/2014. (II. 26.) Korm. rendelet a fogyasztó és vállalkozás közötti szerződések részletes szabályairól</li>
          <li>373/2021. (VI. 30.) Korm. rendelet az áruk adásvételére, digitális tartalom és digitális szolgáltatás nyújtására irányuló szerződések részletes szabályairól</li>
          <li>Az Európai Parlament és a Tanács 2016/679 rendelete (GDPR)</li>
        </ul>
      </Section>

      <Section title="6. A szolgáltatások köre">
        <p>A Digitális TudásTér különösen az alábbi szolgáltatásokat kínálhatja:</p>
        <ul>
          <li>Online tanfolyamok és személyes képzések</li>
          <li>Csoportos vagy egyéni konzultációk</li>
          <li>Digitális tananyagok, letölthető oktatási anyagok</li>
          <li>Canva, Google, AI, weboldal, webshop, okostelefon és számítógépes alapismereti képzések</li>
          <li>Weboldal- és webshopkészítési szolgáltatások</li>
          <li>Digitális marketing és automatizációs szolgáltatások</li>
          <li>Egyedi ajánlat alapján nyújtott digitális szolgáltatások</li>
        </ul>
      </Section>

      <Section title="7. A vásárlás / jelentkezés menete">
        <p>A weboldalon a Vásárló kiválasztja a megvásárolni kívánt tanfolyamot, szolgáltatást vagy konzultációt, megadja a szükséges adatokat, majd véglegesíti a rendelést. A rendelés elküldésével a Vásárló elfogadja a jelen ÁSZF-et és az Adatkezelési tájékoztatót.</p>
        <p>A Szolgáltató a rendelés vagy jelentkezés beérkezését e-mailben visszaigazolja. A szerződés a Szolgáltató visszaigazoló e-mailjével vagy a fizetés sikeres teljesítésével jön létre.</p>
      </Section>

      <Section title="8. Árak">
        <p>A weboldalon feltüntetett árak magyar forintban értendők és tartalmazzák az általános forgalmi adót, amennyiben a Szolgáltató az adott értékesítés tekintetében áfafizetésre köteles.</p>
        <p>A Szolgáltató fenntartja a jogot az árak módosítására. Az árváltozás a már visszaigazolt rendeléseket nem érinti.</p>
      </Section>

      <Section title="9. Fizetési módok">
        <p>A Digitális TudásTér weboldalon jelenleg az alábbi fizetési mód érhető el: online bankkártyás fizetés Stripe rendszeren keresztül. A fizetési adatok közvetlenül a fizetési szolgáltató biztonságos felületén kerülnek megadásra - a Szolgáltató a teljes bankkártyaadatokat nem ismeri meg és nem tárolja.</p>
      </Section>

      <Section title="10. Számlázás">
        <p>A Szolgáltató a vásárlásról elektronikus számlát állít ki Billingo rendszerén keresztül. A számla elektronikus úton kerül megküldésre a Vásárló által megadott e-mail-címre. A Vásárló felel a számlázási adatok pontosságáért.</p>
      </Section>

      <Section title="11. Teljesítés módja">
        <SubSection title="11.1. Online tanfolyam vagy digitális képzés">
          <p>A Szolgáltató a sikeres fizetést követően e-mailben biztosítja a hozzáférést a tanfolyamhoz.</p>
        </SubSection>
        <SubSection title="11.2. Konzultáció">
          <p>A Felek e-mailben, telefonon vagy más elektronikus módon egyeztetik az időpontot és a részleteket.</p>
        </SubSection>
        <SubSection title="11.3. Egyedi szolgáltatás">
          <p>Weboldal-, webshop- vagy egyéb egyedi szolgáltatás esetén a részleteket a Felek egyedi ajánlatban rögzítik.</p>
        </SubSection>
      </Section>

      <Section title="12. Elállási jog">
        <p>Fogyasztónak minősülő Vásárlót főszabály szerint 14 napos elállási jog illeti meg, amelyet a szerződés megkötésétől számított 14 napon belül gyakorolhat.</p>
        <p><strong>Digitális tartalom és online tanfolyam esetén az elállási jog korlátozott:</strong> ha a Vásárló kifejezetten hozzájárult a teljesítés azonnali megkezdéséhez, és tudomásul vette, hogy ezzel elveszíti elállási jogát, a teljesítés megkezdése után az elállási jog nem gyakorolható.</p>
        <p>Az elállási nyilatkozatot az <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a> e-mail-címre lehet elküldeni. Részletesen lásd az <a href="/elallasi-tajekoztato" className="text-pulse-orange hover:underline">Elállási tájékoztatóban</a>.</p>
      </Section>

      <Section title="13. Panaszügyintézés">
        <p>A Vásárló panaszát az alábbi elérhetőségeken terjesztheti elő:</p>
        <ul>
          <li>E-mail: info@digitalistudaster.hu</li>
          <li>Telefon: +36 30 159 5952</li>
          <li>Posta: 2458 Kulcs, Ifjúság utca 32.</li>
        </ul>
        <p>Az írásbeli panaszt a Szolgáltató 30 napon belül érdemben megválaszolja. Részletesen lásd a <a href="/panaszkezeles" className="text-pulse-orange hover:underline">Panaszkezelési tájékoztatóban</a>.</p>
      </Section>

      <Section title="14. Felelősség korlátozása">
        <p>A Digitális TudásTér tanfolyamai oktatási és tájékoztatási célokat szolgálnak. A Szolgáltató törekszik a tartalmak pontosságára, azonban nem garantál konkrét üzleti, pénzügyi vagy bevételi eredményt. A tanfolyamokon elhangzottak alkalmazása a Vásárló saját döntése és felelőssége.</p>
      </Section>

      <Section title="15. Szerzői jogok">
        <p>A Digitális TudásTér tananyagai, videói, PDF-jei, sablonjai és egyéb tartalmai szerzői jogi védelem alatt állnak. A megvásárolt tananyag kizárólag személyes tanulási célra használható. Tilos a másolás, továbbértékesítés, nyilvános közzététel és engedély nélküli terjesztés.</p>
      </Section>

      <Section title="16. Adatkezelés">
        <p>A Szolgáltató a Vásárló személyes adatait a mindenkor hatályos <a href="/adatkezeles" className="text-pulse-orange hover:underline">Adatkezelési tájékoztató</a> szerint kezeli.</p>
      </Section>

      <Section title="17. Záró rendelkezések">
        <p>A jelen ÁSZF-ben nem szabályozott kérdésekben a magyar jog rendelkezései irányadók. A Felek vitás ügyeiket elsősorban békés úton próbálják rendezni. A jelen ÁSZF 2026. június 5. napjától hatályos.</p>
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