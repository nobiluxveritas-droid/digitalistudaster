import React from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { FolderOpen, FileText, Table, Palette, Type, Layout, Eye, Smartphone, Check, X, Minus, Layers, MousePointer2, Zap, Search, GraduationCap, KeyRound, Cloud, Fingerprint, Users, Mail, Calendar, ScanLine, Camera, CreditCard, MessageCircle, Share2, StickyNote, Video } from 'lucide-react';

const B = 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352';

/**
 * HTML-alapú infografika komponens — képek helyett reszponzív HTML/SVG.
 * A `type` prop határozza meg, melyik infografika jelenjen meg.
 */
export default function HtmlInfographic({ type }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const prefersReduced = useReducedMotion();

  const animProps = prefersReduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.5 } };

  if (type === 'drive-docs-sheets') {
    const tools = [
      { icon: FolderOpen, name: 'Google Drive', color: '#F97316', tasks: ['Fájlok tárolása a felhőben', 'Mappákba rendezés', 'Megosztás jogosultságokkal', 'Biztonsági mentés', 'Bármely eszközről elérés'] },
      { icon: FileText, name: 'Google Docs', color: '#7C3AED', tasks: ['Szöveges dokumentumok írása', 'Közös szerkesztés valós időben', 'Kommentelés és javaslatok', 'Automatikus mentés', 'Verziótörténet nyomon követése'] },
      { icon: Table, name: 'Google Sheets', color: '#3B1E54', tasks: ['Táblázatok és adatok kezelése', 'Képletek és függvények', 'Vevőlista, kiadáskövetés', 'Diagramok készítése', 'Google Forms adatok gyűjtése'] },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">Drive, Docs és Sheets — mire való mindegyik?</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              {...(prefersReduced ? {} : { initial: { opacity: 0, y: 20 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.4, delay: i * 0.15 } })}
              className="rounded-2xl border border-soft-border bg-white p-5 sm:p-6 text-center shadow-sm"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center" style={{ background: `${tool.color}15` }}>
                <tool.icon className="w-6 h-6" style={{ color: tool.color }} />
              </div>
              <h4 className="font-bold text-graphite mb-3 text-sm">{tool.name}</h4>
              <ul className="space-y-2 text-left">
                {tool.tasks.map((task, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: tool.color }} />
                    {task}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'canva-5-steps') {
    const steps = [
      { icon: Palette, title: 'Tudd, mit mondasz', desc: 'Mielőtt megnyitod a Canvát, írd le egy mondatban: mit akarsz kommunikálni, kinek.' },
      { icon: Layout, title: 'Válassz sablont', desc: 'Ne nulláról indulj. Keress egy sablont, ami közel áll ahhoz, amit szeretnél.' },
      { icon: Type, title: 'Cseréld le a színeket', desc: 'Használd a saját márkaszíneidet, ne a sablon színeit.' },
      { icon: Minus, title: 'Egyszerűsíts', desc: 'Kevesebb szöveg, kevesebb elem, nagyobb betűk. Ha kételkedsz, töröld ki.' },
      { icon: Smartphone, title: 'Ellenőrizd mobilon', desc: 'A legtöbben telefonról látják a posztjaidat. Kicsin nézd meg: olvasható-e?' },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">Profi grafika 5 lépésben</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              {...(prefersReduced ? {} : { initial: { opacity: 0, y: 20 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.4, delay: i * 0.12 } })}
              className="flex-1 rounded-2xl border border-soft-border bg-white p-5 relative shadow-sm"
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-pulse-orange text-white flex items-center justify-center text-sm font-bold shadow-md">{i + 1}</div>
              <div className="w-10 h-10 mb-3 mt-2 rounded-xl flex items-center justify-center bg-warm-pearl">
                <step.icon className="w-5 h-5 text-pulse-orange" />
              </div>
              <h4 className="font-bold text-graphite mb-2 text-sm">{step.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'canva-comparison') {
    const rows = [
      { feature: 'Sablonok', free: '250 000+', pro: '100+ millió' },
      { feature: 'Brand Kit (színek, betűtípus, logó)', free: false, pro: true },
      { feature: 'Háttér eltávolítás', free: false, pro: true },
      { feature: 'Átméretezés (Magic Resize)', free: false, pro: true },
      { feature: 'Tárhely', free: '5 GB', pro: '1 TB' },
      { feature: 'Csapatmunka', free: '3 főig', pro: 'Korlátlan' },
      { feature: 'Exportálás', free: 'PDF, PNG, JPG', pro: 'Minden + átlátszó háttér' },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">Canva Free vs. Pro — funkció-összehasonlítás</h3>
        <div className="overflow-x-auto rounded-2xl border border-soft-border shadow-sm">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="bg-deep-purple text-white">
                <th className="text-left px-4 py-3 font-bold">Funkció</th>
                <th className="text-center px-4 py-3 font-bold">Free</th>
                <th className="text-center px-4 py-3 font-bold">Pro</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-warm-pearl/40'}>
                  <td className="px-4 py-3 font-medium text-graphite">{row.feature}</td>
                  <td className="text-center px-4 py-3 text-muted-foreground">
                    {row.free === true ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : row.free === false ? <X className="w-5 h-5 text-red-400 mx-auto" /> : row.free}
                  </td>
                  <td className="text-center px-4 py-3 text-graphite font-semibold">
                    {row.pro === true ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : row.pro === false ? <X className="w-5 h-5 text-red-400 mx-auto" /> : row.pro}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-3">
          Az árak az aktuális Canva-árazás szerint változhatnak — lásd a{' '}
          <a href="https://www.canva.com/pricing/" target="_blank" rel="noopener noreferrer" className="text-pulse-orange underline hover:no-underline">hivatalos Canva árlistát</a>.
        </p>
      </motion.div>
    );
  }

  if (type === 'canva-7-tips') {
    const tips = [
      { icon: Palette, title: '2-3 márkaszín', desc: 'Válassz 2-3 alapszínt, és mindent ezekből rakj össze.' },
      { icon: Type, title: 'Max 3 betűtípus', desc: 'Egy a címsornak, egy a szövegtörzsnek — ez elég.' },
      { icon: Layers, title: 'Fehér tér', desc: 'Hagyd lélegezni a designt — a fehéreség elegancia.' },
      { icon: Layout, title: 'Canva grid-ek', desc: 'Használd az elrendezési rácsokat a precíz pozicionáláshoz.' },
      { icon: Eye, title: 'Fotó minősége', desc: 'Egy jó fotó sokat számol — természetes fény, tiszta kompozíció.' },
      { icon: Check, title: 'Következetesség', desc: 'Ugyanaz a stílus minden anyagban — így ismernek meg.' },
      { icon: Zap, title: 'Animáció', desc: 'Egy kattintás — a mozgás több figyelmet kap.' },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">7 Canva tipp — gyors áttekintés</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              {...(prefersReduced ? {} : { initial: { opacity: 0, x: -10 }, animate: inView ? { opacity: 1, x: 0 } : {}, transition: { duration: 0.3, delay: i * 0.08 } })}
              className="flex items-start gap-3 rounded-xl border border-soft-border bg-white p-4 shadow-sm"
            >
              <div className="shrink-0 w-8 h-8 rounded-lg bg-warm-pearl flex items-center justify-center">
                <tip.icon className="w-4 h-4 text-pulse-orange" />
              </div>
              <div>
                <span className="text-xs font-bold text-pulse-orange">{i + 1}.</span>
                <span className="font-bold text-graphite text-sm ml-1">{tip.title}</span>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{tip.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'weboldal-vs-webshop') {
    const rows = [
      { situation: 'Szolgáltatást nyújtasz (coach, tanácsadó, fodrász)', weboldal: true, webshop: false },
      { situation: 'Fizikai terméket árulsz', weboldal: false, webshop: true },
      { situation: 'Digitális terméket árulsz (e-book, kurzus)', weboldal: false, webshop: true },
      { situation: 'Portfóliót mutatsz be', weboldal: true, webshop: false },
      { situation: 'Helyi vállalkozás vagy', weboldal: true, webshop: false },
      { situation: 'Több termékből áll a kínálat', weboldal: false, webshop: true },
      { situation: 'Időpontfoglalás kell', weboldal: true, webshop: false },
      { situation: 'Automatikus rendeléskezelés kell', weboldal: false, webshop: true },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">Mikor kell weboldal, mikor webshop?</h3>
        <div className="overflow-x-auto rounded-2xl border border-soft-border shadow-sm">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="bg-deep-purple text-white">
                <th className="text-left px-4 py-3 font-bold">Helyzet</th>
                <th className="text-center px-4 py-3 font-bold">Weboldal</th>
                <th className="text-center px-4 py-3 font-bold">Webshop</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-warm-pearl/40'}>
                  <td className="px-4 py-3 font-medium text-graphite">{row.situation}</td>
                  <td className="text-center px-4 py-3">
                    {row.weboldal ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                  </td>
                  <td className="text-center px-4 py-3">
                    {row.webshop ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-3">
          Ha mindkettőre szükséged van, egy hibrid megoldás is lehetséges: bemutatkozó weboldal + egyszerű fizetési lehetőség.
        </p>
      </motion.div>
    );
  }

  if (type === 'digital-basics-path') {
    const paths = [
      { icon: Search, question: 'Nem találnak a Google-ben?', answer: 'Google Business profil + egyszerű weboldal', color: '#F97316' },
      { icon: FolderOpen, question: 'Káosz a fájlok között?', answer: 'Google Drive + mappastruktúra', color: '#7C3AED' },
      { icon: Palette, question: 'Nincs egységes arculat?', answer: 'Canva + 2-3 márkaszín + logó', color: '#F97316' },
      { icon: Zap, question: 'Minden kézzel megy?', answer: 'ChatGPT + automatizálás alapjai', color: '#7C3AED' },
      { icon: GraduationCap, question: 'Nem vagy biztos benne?', answer: 'Vállalkozói Digitális Alapok képzés', color: '#F97316' },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">Mivel kezdd? — döntési útvonal</h3>
        <div className="space-y-3">
          {paths.map((path, i) => (
            <motion.div
              key={i}
              {...(prefersReduced ? {} : { initial: { opacity: 0, x: -10 }, animate: inView ? { opacity: 1, x: 0 } : {}, transition: { duration: 0.3, delay: i * 0.1 } })}
              className="flex items-center gap-4 rounded-2xl border border-soft-border bg-white p-4 shadow-sm"
            >
              <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${path.color}15` }}>
                <path.icon className="w-5 h-5" style={{ color: path.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-graphite">{path.question}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{path.answer}</p>
              </div>
              {i < paths.length - 1 && <div className="hidden sm:block shrink-0 text-pulse-orange/30">↓</div>}
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'security-5-steps') {
    const steps = [
      { icon: KeyRound, title: 'Jelszókezelő', desc: 'Bitwarden vagy Google Password Manager — egy mesterjelszó, többé nem kell fejben tartani.', color: '#F97316' },
      { icon: Smartphone, title: 'Kétlépcsős azonosítás', desc: 'Gmail, Facebook, bank — mindenhol kapcsold be a 2FA-t.', color: '#7C3AED' },
      { icon: Cloud, title: 'Felhőalapú adatmentés', desc: '3-2-1 szabály: 3 másolat, 2 eszköz, 1 a felhőben.', color: '#F97316' },
      { icon: Fingerprint, title: 'Passkey beállítása', desc: 'Ujjlenyomattal vagy arcfelismeréssel belépés — jelszó nélkül.', color: '#7C3AED' },
      { icon: Users, title: 'Jogosultságok ellenőrzése', desc: 'Kinek van hozzáférése? Ne add oda a jelszavad — használj jogosultságkezelést.', color: '#F97316' },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">5 alapvető biztonsági lépés</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              {...(prefersReduced ? {} : { initial: { opacity: 0, y: 20 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.3, delay: i * 0.1 } })}
              className="rounded-2xl border border-soft-border bg-white p-5 shadow-sm relative"
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full text-white flex items-center justify-center text-sm font-bold shadow-md" style={{ background: step.color }}>{i + 1}</div>
              <div className="w-10 h-10 mb-3 mt-2 rounded-xl flex items-center justify-center" style={{ background: `${step.color}15` }}>
                <step.icon className="w-5 h-5" style={{ color: step.color }} />
              </div>
              <h4 className="font-bold text-graphite mb-2 text-sm">{step.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'smartphone-10-tasks') {
    const tasks = [
      { icon: Mail, label: 'E-mail intézés', color: '#F97316' },
      { icon: Calendar, label: 'Naptárkezelés', color: '#7C3AED' },
      { icon: ScanLine, label: 'Dokumentumszkennelés', color: '#F97316' },
      { icon: Camera, label: 'Fotózás', color: '#7C3AED' },
      { icon: CreditCard, label: 'Bankolás', color: '#F97316' },
      { icon: MessageCircle, label: 'Ügyfélkommunikáció', color: '#7C3AED' },
      { icon: Share2, label: 'Közösségi poszt', color: '#F97316' },
      { icon: FolderOpen, label: 'Fájlkezelés (Drive)', color: '#7C3AED' },
      { icon: StickyNote, label: 'Jegyzetelés', color: '#F97316' },
      { icon: Video, label: 'Videóhívás', color: '#7C3AED' },
    ];
    return (
      <motion.div ref={ref} {...animProps} className="my-10">
        <h3 className="text-center text-lg font-black text-deep-purple mb-6">10 vállalkozói feladat — telefonról is</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {tasks.map((task, i) => (
            <motion.div
              key={i}
              {...(prefersReduced ? {} : { initial: { opacity: 0, scale: 0.9 }, animate: inView ? { opacity: 1, scale: 1 } : {}, transition: { duration: 0.3, delay: i * 0.06 } })}
              className="rounded-2xl border border-soft-border bg-white p-4 text-center shadow-sm"
            >
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl flex items-center justify-center" style={{ background: `${task.color}15` }}>
                <task.icon className="w-5 h-5" style={{ color: task.color }} />
              </div>
              <span className="text-xs font-bold text-pulse-orange block mb-1">{i + 1}.</span>
              <p className="text-xs text-graphite font-medium leading-tight">{task.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  return null;
}