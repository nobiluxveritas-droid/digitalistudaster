import React, { useEffect } from 'react';
import { CreditCard, Receipt, ShieldCheck, Building2 } from 'lucide-react';
import LegalLayout from './LegalLayout';

export default function FizetesSzamlazas() {
  useEffect(() => { document.title = 'Fizetés és számlázás | Digitális TudásTér'; }, []);
  return (
    <LegalLayout
      title="Fizetés és számlázás"
      desc="Fizetési módokra és számlázásra vonatkozó információk."
      date="Hatályos: 2026. június 5."
    >
      {/* Gyors összefoglaló kártyák */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {[
          { icon: CreditCard, title: 'Biztonságos fizetés', desc: 'Stripe bankkártyás fizetés SSL titkosítással', color: '#7C3AED' },
          { icon: Receipt, title: 'Elektronikus számla', desc: 'Billingo rendszeren keresztül, e-mailben', color: '#F97316' },
          { icon: ShieldCheck, title: 'Kártyaadat védelem', desc: 'A Szolgáltató nem látja és nem tárolja a kártyaadatokat', color: '#22C55E' },
          { icon: Building2, title: 'Céges vásárlás', desc: 'Adószám megadása szükséges a számlához', color: '#0EA5E9' },
        ].map(({ icon: Icon, title, desc, color }, i) => (
          <div key={i} className="bg-white rounded-2xl border border-soft-border p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}20` }}>
              <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <div>
              <h3 className="font-bold text-graphite text-sm mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <Section title="1. Jelenlegi fizetési lehetőségek">
        <p>A Digitális TudásTér weboldalán jelenleg az alábbi fizetési módok érhetők el:</p>
        <div className="bg-deep-purple/5 border border-deep-purple/20 rounded-xl p-4">
          <p className="font-bold text-deep-purple mb-1">Online bankkártyás fizetés – Stripe</p>
          <p className="text-sm text-muted-foreground">Visa, Mastercard és egyéb bankkártyák elfogadva. A fizetés a Stripe biztonságos oldalán történik.</p>
        </div>
        <p className="text-sm italic text-muted-foreground">Tervezett fizetési mód (bevezetés folyamatban): Viva / VivaWallet</p>
      </Section>

      <Section title="2. A fizetési folyamat menete">
        <ol className="list-decimal list-inside space-y-2">
          <li>A Vásárló kiválasztja a megvásárolni kívánt tanfolyamot / szolgáltatást.</li>
          <li>A pénztár oldalon megadja a kapcsolati és számlázási adatait.</li>
          <li>Elfogadja az ÁSZF-et és az Adatkezelési tájékoztatót.</li>
          <li>A „Megveszem" gombra kattintva a Stripe biztonságos fizetési oldalára kerül.</li>
          <li>Megadja bankkártyaadatait és jóváhagyja a fizetést.</li>
          <li>Sikeres fizetés után visszakerül a weboldalra, és e-mailben megkapja a visszaigazolást és a hozzáférési adatokat.</li>
        </ol>
      </Section>

      <Section title="3. Bankkártyaadatok biztonsága">
        <p>A bankkártya teljes száma, lejárati dátuma és CVC/CVV kódja <strong>közvetlenül a Stripe fizetési szolgáltató biztonságos, PCI DSS tanúsított rendszerébe</strong> kerül megadásra.</p>
        <p>A Digitális TudásTér (NobiLux Veritas Bt.) a teljes bankkártyaadatokat <strong>nem ismeri meg és nem tárolja</strong>. A Szolgáltató csak a fizetés sikerességéről kap visszajelzést (tranzakciós azonosító, fizetési státusz formájában).</p>
      </Section>

      <Section title="4. Számlázás">
        <p>A Digitális TudásTér a vásárlásokról <strong>elektronikus számlát állít ki Billingo rendszerén keresztül</strong>.</p>
        <ul>
          <li>A számla a Vásárló által megadott e-mail-címre kerül megküldésre.</li>
          <li>A számla a Vásárló által megadott számlázási adatok alapján készül.</li>
          <li><strong>A Vásárló felelős a pontos számlázási adatok megadásáért.</strong> Hibás adatok esetén utólagos módosítás kérhetősége korlátozott.</li>
          <li>Céges vásárlás esetén az adószám megadása szükséges a jogszerű számlaadáshoz.</li>
        </ul>
      </Section>

      <Section title="5. Számlázási adatok megőrzése">
        <p>A számlázási adatokat a Szolgáltató a számviteli jogszabályok (2000. évi C. törvény) alapján <strong>8 évig</strong> köteles megőrizni. Ez az adatkezelés jogi kötelezettségen alapul, és ez idő alatt az érintett törlési kérelme nem teljesíthető.</p>
      </Section>

      <Section title="6. Árfolyam és deviza">
        <p>A weboldalon feltüntetett árak <strong>magyar forintban (HUF)</strong> értendők. Az árak tartalmazzák az általános forgalmi adót, amennyiben a Szolgáltató az adott értékesítés tekintetében áfafizetésre köteles.</p>
      </Section>

      <Section title="7. Kuponkódok és kedvezmények">
        <p>A Vásárló a pénztár oldalon kuponkódot válthat be. A kupon összegét a rendszer automatikusan levonja a végösszegből. A kuponkódok egymással általában nem vonhatók össze, és utólag nem érvényesíthetők.</p>
      </Section>

      <Section title="8. Fizetési problémák">
        <p>Fizetési hiba vagy sikertelen tranzakció esetén kérjük, ellenőrizze bankkártyaadatait, majd próbálja újra. Tartós probléma esetén vegye fel velünk a kapcsolatot: <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a></p>
      </Section>

      <Section title="9. Számlázási szolgáltató adatai">
        <Table rows={[
          ['Neve', 'Billingo Technologies Zrt.'],
          ['Székhely', '1133 Budapest, Árbóc utca 6. I. emelet'],
          ['Adószám', '27926309-2-41'],
          ['Cégjegyzékszám', '01-10-140802'],
          ['E-mail', 'hello@billingo.hu'],
          ['Weboldal', 'billingo.hu'],
        ]} />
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