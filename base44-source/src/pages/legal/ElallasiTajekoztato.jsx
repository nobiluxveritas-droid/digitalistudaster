import React, { useEffect } from 'react';
import LegalLayout from './LegalLayout';

export default function ElallasiTajekoztato() {
  useEffect(() => { document.title = 'Elállási tájékoztató | Digitális TudásTér'; }, []);
  return (
    <LegalLayout
      title="Elállási tájékoztató"
      desc="Az elállási és felmondási jogra vonatkozó részletes tájékoztató."
      date="Hatályos: 2026. június 5."
    >
      <Section title="1. Az elállási jog általános szabályai">
        <p>A fogyasztónak minősülő Vásárlót főszabály szerint <strong>14 napos elállási jog</strong> illeti meg a szerződés megkötésétől számított 14 napon belül, indoklás nélkül.</p>
        <p>Az elállási jog 45/2014. (II. 26.) Korm. rendelet és a 373/2021. (VI. 30.) Korm. rendelet rendelkezései alapján illeti meg a fogyasztót.</p>
      </Section>

      <Section title="2. Az elállási jog korlátozása – digitális tartalom és online tanfolyam">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <h3 className="font-bold text-amber-800 mb-2">⚠️ Fontos tudnivaló digitális termékek esetén</h3>
          <p className="text-amber-700 text-sm leading-relaxed">A fogyasztó <strong>nem gyakorolhatja elállási jogát</strong>, ha:</p>
          <ul className="text-amber-700 text-sm mt-2 space-y-1">
            <li>a nem tárgyi adathordozón nyújtott digitális tartalom teljesítése megkezdődött,</li>
            <li>a teljesítés megkezdéséhez a fogyasztó előzetesen kifejezetten hozzájárult,</li>
            <li>és a fogyasztó egyidejűleg nyilatkozott arról, hogy tudomásul veszi: a teljesítés megkezdésével elveszíti az elállási jogát.</li>
          </ul>
        </div>
        <p>Online tanfolyam, digitális képzés vagy azonnal hozzáférhető digitális tartalom vásárlásakor a vásárlás véglegesítése előtt meg kell jelölni a következő nyilatkozatot:</p>
        <div className="bg-sandstone border border-soft-border rounded-xl p-4 text-sm italic">
          „Kifejezetten hozzájárulok ahhoz, hogy a digitális tartalomhoz / online tanfolyamhoz való hozzáférés a fizetést követően azonnal megkezdődjön, és tudomásul veszem, hogy a teljesítés megkezdésével a jogszabály szerinti elállási jogomat elveszítem."
        </div>
      </Section>

      <Section title="3. Elállási jog érvényesítése">
        <p>Az elállási szándékot az alábbi elérhetőségeken kell közölni:</p>
        <ul>
          <li>E-mail: <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a></li>
          <li>Posta: 2458 Kulcs, Ifjúság utca 32.</li>
        </ul>
        <p>Az elállás határidőben teljesítettnek minősül, ha a fogyasztó az elállási nyilatkozatát a 14 napos határidő lejárta előtt elküldi.</p>
      </Section>

      <Section title="4. Visszatérítés elállás esetén">
        <p>Jogos elállás esetén a Szolgáltató a fogyasztó által megfizetett összeget legkésőbb az elállási nyilatkozat kézhezvételétől számított <strong>14 napon belül</strong> visszatéríti.</p>
        <p>A visszatérítés az eredeti fizetési móddal történik, kivéve, ha a Felek másként állapodnak meg. A Szolgáltató jogosult visszatartani vagy arányosan csökkenteni a visszatérítendő összeget, ha a szolgáltatás teljesítése a fogyasztó kifejezett kérésére már megkezdődött.</p>
      </Section>

      <Section title="5. Elállási nyilatkozatminta">
        <div className="bg-sandstone border border-soft-border rounded-2xl p-6 text-sm space-y-3">
          <p className="font-bold text-graphite">Elállási nyilatkozatminta</p>
          <p><strong>Címzett:</strong> NobiLux Veritas Bt. / Digitális TudásTér<br/>
          <strong>E-mail:</strong> info@digitalistudaster.hu<br/>
          <strong>Postai cím:</strong> 2458 Kulcs, Ifjúság utca 32.</p>
          <hr className="border-soft-border"/>
          <p>Alulírott kijelentem, hogy gyakorlom elállási jogomat az alábbi termék / szolgáltatás megvásárlására irányuló szerződés tekintetében:</p>
          <div className="space-y-1 text-muted-foreground">
            <p>Megrendelés dátuma: ___________________________</p>
            <p>Vásárló neve: ___________________________</p>
            <p>Vásárló e-mail-címe: ___________________________</p>
            <p>Megrendelt szolgáltatás / tanfolyam: ___________________________</p>
            <p>Fizetés összege: ___________________________</p>
            <p>Visszatérítés bankszámlaszáma (ha szükséges): ___________________________</p>
            <p>Kelt: ___________________________</p>
          </div>
        </div>
      </Section>

      <Section title="6. Lemondás és időpontmódosítás – konzultáció esetén">
        <p>Konzultáció esetén a Résztvevő köteles a lemondási vagy időpontmódosítási igényét a lehető leghamarabb jelezni. Amennyiben a Résztvevő az egyeztetett időpontban nem jelenik meg, a Szolgáltató a konzultációt teljesítettnek tekintheti.</p>
      </Section>

      <Section title="7. Kapcsolat">
        <p>Elállással kapcsolatos kérdéseit az alábbi elérhetőségen terjesztheti elő:<br/>
        <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">info@digitalistudaster.hu</a> | +36 30 159 5952</p>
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