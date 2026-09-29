import React, { useEffect } from 'react';
import LegalLayout from './LegalLayout';

export default function Impresszum() {
  useEffect(() => { document.title = 'Impresszum | Digitális TudásTér'; }, []);
  return (
    <LegalLayout title="Impresszum" desc="A Digitális TudásTér üzemeltetőjének adatai.">
      <Section title="1. Szolgáltató adatai">
        <Table rows={[
          ['Szolgáltató neve', 'NobiLux Veritas Szolgáltató Betéti Társaság'],
          ['Rövidített név', 'NobiLux Veritas Bt.'],
          ['Márkanév', 'Digitális TudásTér'],
          ['Székhely', '2458 Kulcs, Ifjúság utca 32.'],
          ['Cégjegyzékszám', '07-06-016875'],
          ['Adószám', '20999689-1-07'],
          ['Nyilvántartó hatóság', 'Székesfehérvári Törvényszék Cégbírósága'],
          ['Képviselő', 'Bartos Balázs'],
          ['E-mail', 'info@digitalistudaster.hu'],
          ['Telefonszám', '+36 30 159 5952'],
          ['Weboldal', 'www.digitalistudaster.hu'],
        ]} />
      </Section>

      <Section title="2. A weboldal célja">
        <p>A Digitális TudásTér weboldal célja digitális oktatási, képzési, tanfolyami, konzultációs, weboldal- és webshopkészítési, valamint digitális vállalkozásfejlesztési szolgáltatások bemutatása és értékesítése.</p>
      </Section>

      <Section title="3. Weboldal / alkalmazás platform">
        <Table rows={[
          ['Szolgáltató neve', 'Base44, Inc.'],
          ['Weboldal', 'base44.com'],
          ['Adatvédelmi kapcsolattartás', 'compliance@base44.com'],
        ]} />
      </Section>

      <Section title="4. Domainszolgáltató">
        <Table rows={[
          ['Szolgáltató neve', 'BlazeArts Kft. / Forpsi'],
          ['Székhely', '1096 Budapest, Thaly Kálmán utca 39.'],
          ['Levelezési cím', '6090 Kunszentmiklós, Szent Erzsébet tér 11.'],
          ['Cégjegyzékszám', '01-09-389087'],
          ['Adószám', '12539833-2-43'],
          ['E-mail', 'info@forpsi.hu'],
          ['Weboldal', 'forpsi.hu'],
        ]} />
      </Section>

      <Section title="5. Számlázási szolgáltató">
        <Table rows={[
          ['Szolgáltató neve', 'Billingo Technologies Zrt.'],
          ['Székhely', '1133 Budapest, Árbóc utca 6. I. emelet'],
          ['Cégjegyzékszám', '01-10-140802'],
          ['Adószám', '27926309-2-41'],
          ['E-mail', 'hello@billingo.hu'],
          ['Weboldal', 'billingo.hu'],
        ]} />
      </Section>

      <Section title="6. Online fizetési szolgáltató">
        <p>A Digitális TudásTér jelenleg Stripe online fizetési rendszert használ. A bankkártyaadatok közvetlenül a fizetési szolgáltató biztonságos rendszerében kerülnek megadásra - a Szolgáltató a teljes bankkártyaadatokat nem ismeri meg és nem tárolja.</p>
        <p>Tervezett további fizetési szolgáltató: Viva / VivaWallet.</p>
      </Section>

      <Section title="7. Ügyféladat-kezelő és e-mail szolgáltatók">
        <Table rows={[
          ['CRM rendszer', 'HubSpot'],
          ['E-mail küldés / automatizáció', 'Resend / Plus Five Five, Inc.'],
        ]} />
      </Section>

      <Section title="8. Szerzői jogi rendelkezések">
        <p>A weboldalon található szövegek, grafikák, képek, arculati elemek, tananyagok, videók, letölthető dokumentumok és egyéb tartalmak szerzői jogi védelem alatt állhatnak. Engedély nélküli másolásuk, terjesztésük, módosításuk vagy kereskedelmi célú felhasználásuk tilos.</p>
      </Section>

      <Section title="9. Kapcsolat">
        <Table rows={[
          ['E-mail', 'info@digitalistudaster.hu'],
          ['Telefon', '+36 30 159 5952'],
          ['Postai cím', '2458 Kulcs, Ifjúság utca 32.'],
          ['Weboldal', 'www.digitalistudaster.hu'],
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