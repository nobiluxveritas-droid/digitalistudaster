import React, { useEffect } from 'react';
import { Mail, Phone, MapPin, Scale } from 'lucide-react';
import LegalLayout from './LegalLayout';

export default function Panaszkezeles() {
  useEffect(() => { document.title = 'Panaszkezelés | Digitális TudásTér'; }, []);
  return (
    <LegalLayout
      title="Panaszkezelés"
      desc="Panaszkezelési eljárásra vonatkozó tájékoztató és jogorvoslati lehetőségek."
      date="Hatályos: 2026. június 5."
    >
      {/* Elérhetőség kártyák */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Mail, label: 'E-mail', value: 'info@digitalistudaster.hu', href: 'mailto:info@digitalistudaster.hu', color: '#7C3AED' },
          { icon: Phone, label: 'Telefon', value: '+36 30 159 5952', href: 'tel:+36301595952', color: '#F97316' },
          { icon: MapPin, label: 'Postai cím', value: '2458 Kulcs, Ifjúság utca 32.', href: null, color: '#0EA5E9' },
        ].map(({ icon: Icon, label, value, href, color }, i) => (
          <div key={i} className="bg-white rounded-2xl border border-soft-border p-5 text-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: `${color}15` }}>
              <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <p className="text-xs text-muted-foreground mb-1">{label}</p>
            {href ? (
              <a href={href} className="text-sm font-semibold text-graphite hover:text-pulse-orange transition-colors">{value}</a>
            ) : (
              <p className="text-sm font-semibold text-graphite">{value}</p>
            )}
          </div>
        ))}
      </div>

      <Section title="1. Panasz benyújtásának módjai">
        <p>A Vásárló a Digitális TudásTér szolgáltatásával, tanfolyamával, vásárlásával vagy a Szolgáltató magatartásával kapcsolatos panaszát az alábbi módokon terjesztheti elő:</p>
        <ul>
          <li><strong>E-mailben:</strong> <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a></li>
          <li><strong>Telefonon:</strong> +36 30 159 5952</li>
          <li><strong>Postai úton:</strong> 2458 Kulcs, Ifjúság utca 32.</li>
          <li><strong>Weboldalon keresztül:</strong> www.digitalistudaster.hu kapcsolatfelvételi űrlapon</li>
        </ul>
      </Section>

      <Section title="2. A panaszkezelés menete">
        <div className="space-y-4">
          {[
            { num: '1', title: 'Panasz beérkezése', desc: 'A Szolgáltató a panaszt az összes csatornán fogadja.' },
            { num: '2', title: 'Azonnali kezelés (szóbeli panasz)', desc: 'A szóbeli panaszt a Szolgáltató lehetőség szerint azonnal megvizsgálja és szükség esetén orvosolja. Ha az azonnali kivizsgálás nem lehetséges, a Vásárló kérésére jegyzőkönyv vehető fel.' },
            { num: '3', title: 'Írásbeli panasz megválaszolása', desc: 'Az írásbeli panaszt a Szolgáltató a beérkezéstől számított 30 napon belül írásban, érdemben megválaszolja.' },
            { num: '4', title: 'Jogorvoslati tájékoztatás', desc: 'A panasz elutasítása esetén a Szolgáltató indokolja álláspontját, és tájékoztatja a fogyasztót a rendelkezésre álló jogorvoslati lehetőségekről.' },
          ].map(({ num, title, desc }) => (
            <div key={num} className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-pulse-orange text-white font-bold flex items-center justify-center shrink-0 text-sm">{num}</div>
              <div>
                <h3 className="font-semibold text-graphite mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="3. Fogyasztóvédelmi jogorvoslat">
        <p>Amennyiben a panasz a Szolgáltatóval való egyeztetés során nem rendeződik, a fogyasztó jogosult panasszal fordulni a lakóhelye szerint illetékes fogyasztóvédelmi hatósághoz (fővárosi és vármegyei kormányhivatal).</p>
        <p>A Szolgáltató székhelye szerint illetékes hatóság: <strong>Fejér Vármegyei Kormányhivatal</strong></p>
      </Section>

      <Section title="4. Békéltető testület">
        <p>Amennyiben a fogyasztói jogvita a Szolgáltatóval való egyeztetés során nem rendeződik, a fogyasztó jogosult békéltető testülethez fordulni. A Szolgáltatót a békéltető testületi eljárásban együttműködési kötelezettség terheli.</p>
        <div className="bg-sandstone border border-soft-border rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-deep-purple/10 flex items-center justify-center">
              <Scale className="w-4 h-4 text-deep-purple" />
            </div>
            <h3 className="font-bold text-graphite">Fejér Vármegyei Békéltető Testület</h3>
          </div>
          <Table rows={[
            ['Cím', '8000 Székesfehérvár, Hosszúsétatér 4-6.'],
            ['Telefon', '+36 22 510 310'],
            ['E-mail', 'bekeltetes@fmkik.hu'],
            ['Weboldal', 'bekeltetesfejer.hu'],
          ]} />
          <p className="text-xs text-muted-foreground mt-2">A Fejér Vármegyei Békéltető Testület regionális illetékessége Fejér, Komárom-Esztergom és Veszprém vármegyére terjed ki.</p>
        </div>
      </Section>

      <Section title="5. Bírósági jogérvényesítés">
        <p>Az érintett jogosult bírósághoz fordulni, ha megítélése szerint a személyes adatainak kezelése vagy a Szolgáltató magatartása jogellenes. A pertárgyértéktől és az igény jellegétől függően az illetékes bíróság jár el.</p>
      </Section>

      <Section title="6. NAIH – Adatvédelmi panasz">
        <p>Adatkezeléssel kapcsolatos panasz esetén a Nemzeti Adatvédelmi és Információszabadság Hatósághoz is fordulhat:</p>
        <Table rows={[
          ['Levelezési cím', '1363 Budapest, Pf. 9.'],
          ['Cím', '1055 Budapest, Falk Miksa utca 9–11.'],
          ['E-mail', 'ugyfelszolgalat@naih.hu'],
          ['Telefon', '+36 1 391 1400'],
          ['Weboldal', 'naih.hu'],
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