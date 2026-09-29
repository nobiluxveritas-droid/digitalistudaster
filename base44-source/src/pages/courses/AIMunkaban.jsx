import React from 'react';
import { BrainCircuit } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function AIMunkaban() {
  return (
    <CourseLandingTemplate
      icon={BrainCircuit}
      title="AI a munkában"
      promise="Dolgozz gyorsabban, okosabban, érthető AI-eszközökkel."
      subtitle="Gyakorlati képzés azoknak, akik szeretnék az AI-t e-mailek, szövegek, ötletelés, rendszerezés és napi munkafolyamatok támogatására használni."
      audience={[
        'Alkalmazottaknak',
        'Irodai munkát végzőknek',
        'Vállalkozóknak',
        'Asszisztenseknek',
        'Marketinggel, adminisztrációval vagy ügyfélkommunikációval foglalkozóknak',
      ]}
      problem="Sok munkafolyamat nem azért lassú, mert nehéz, hanem mert mindig mindent nulláról kezdünk. Az AI segíthet gyorsabban haladni."
      learnings={[
        'AI használata e-mailekhez',
        'Szövegírás és átfogalmazás',
        'Ötletelés és tervezés',
        'Meeting jegyzetek és összefoglalók',
        'Táblázatos gondolkodás támogatása',
        'Ügyfélkommunikáció előkészítése',
        'Napi munkafolyamatok gyorsítása',
        'Promptolási alapok munkakörnyezetben',
      ]}
      modules={[
        'AI a munkahelyi kommunikációban',
        'Szövegírás és tartalom AI-val',
        'Ötletelés, tervezés, összefoglalók',
        'Táblázatok és rendszerezés',
        'Gyakorlati promptolás munkára',
        'Összegzés és saját workflow kialakítása',
      ]}
      result="A cél nem az, hogy az AI dolgozzon helyetted, hanem hogy ne neked kelljen minden apró feladatot a nulláról újrakezdened."
      whyNow="Azok, akik most tanulják meg hatékonyan használni az AI-t a munkában, hamarabb és okosabban végeznek a feladataikkal."
      faq={[
        { question: 'Kell hozzá AI előtudás?', answer: 'Nem szükséges, de az AI alapozás tanfolyam jó kiindulópont lehet.' },
        { question: 'Milyen munkakörökben hasznos?', answer: 'Szinte bármilyen irodai, adminisztratív vagy kreatív munkakörben.' },
      ]}
      ctaLabel="Érdekel az AI a munkában"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"}
      courseSlug="ai-a-munkaban"
      relatedCourses={[
        { label: 'AI alapozás', path: '/ai-alapozas' },
        { label: 'AI otthon', path: '/ai-otthon' },
        { label: 'AI automatizáció cégeknek', path: '/ai-automatizacio-cegeknek' },
      ]}
    />
  );
}