import React from 'react';
import { Cpu } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function AIAlapozas() {
  return (
    <CourseLandingTemplate
      icon={Cpu}
      title="AI alapozás kezdőknek"
      promise="Ismerd meg az AI-t érthetően, félelem és szakzsargon nélkül."
      subtitle="Lépésről lépésre megmutatjuk, mire jó a mesterséges intelligencia, hogyan működik a mindennapokban, és hogyan használhatod biztonságosan."
      audience={[
        'Teljesen kezdőknek',
        'Újrakezdőknek',
        'Kisvállalkozóknak',
        'Tanároknak, adminisztratív munkát végzőknek',
        'Akik hallottak már az AI-ról, de nem tudják, hogyan kezdjenek vele',
      ]}
      problem="Mindenki AI-ról beszél, de kevesen magyarázzák el érthetően. Ez a tanfolyam nem technikai zsargonnal, hanem egyszerű nyelven mutatja meg az AI lényegét."
      learnings={[
        'Mi az AI és mire használható',
        'Mire jó a ChatGPT és más AI-eszközök',
        'Hogyan kérdezz jól (promptolási alapok)',
        'Milyen hibákat érdemes elkerülni',
        'Hogyan használd tanulásra, munkára, ötletelésre',
        'Alapvető adatvédelmi és biztonsági szempontok',
      ]}
      modules={[
        'Mi az AI? – érthetően',
        'AI-eszközök áttekintése',
        'Első lépések a ChatGPT-vel',
        'Hogyan kérdezz jól – promptolási alapok',
        'AI használat a gyakorlatban',
        'Biztonság és adatvédelem',
      ]}
      result="A tanfolyam végére nem csak hallottál az AI-ról, hanem magabiztosabban el is tudod kezdeni használni."
      whyNow="Az AI nem a jövő – már a jelen. Minél hamarabb megismered, annál nagyobb előnyben leszel."
      faq={[
        { question: 'Kell hozzá technikai tudás?', answer: 'Nem, teljesen az elejéről indulunk.' },
        { question: 'Melyik AI-eszközöket tanuljuk?', answer: 'Elsősorban a ChatGPT-t, de érintjük a többi népszerű eszközt is.' },
        { question: 'Veszélyes az AI?', answer: 'Nem, ha tudatosan használod. Pont erre tanítunk.' },
      ]}
      ctaLabel="Érdekel az AI alapozás"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80"}
      courseSlug="ai-alapozo"
      relatedCourses={[
        { label: 'AI a munkában', path: '/ai-a-munkaban' },
        { label: 'AI otthon', path: '/ai-otthon' },
        { label: 'AI automatizáció cégeknek', path: '/ai-automatizacio-cegeknek' },
      ]}
    />
  );
}