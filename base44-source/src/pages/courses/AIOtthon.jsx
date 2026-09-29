import React from 'react';
import { Home } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function AIOtthon() {
  return (
    <CourseLandingTemplate
      icon={Home}
      title="AI otthon"
      promise="AI a mindennapokban: egyszerű segítség otthonra."
      subtitle="Tanuld meg, hogyan segíthet az AI receptekben, tervezésben, tanulásban, ügyintézésben, ötletelésben és a családi mindennapok szervezésében."
      audience={[
        'Magánszemélyeknek',
        'Családoknak',
        'Szülőknek',
        'Idősebb felhasználóknak',
        'Akik szeretnék praktikus, hétköznapi módon használni az AI-t',
      ]}
      problem="Az AI nem csak cégeknek és informatikusoknak való. A hétköznapokban is sok apró dologban segíthet – ha megmutatják, hogyan."
      learnings={[
        'AI használata receptekhez és bevásárlólistákhoz',
        'Utazás és programtervezés',
        'Tanulás támogatása',
        'Hivatalos szövegek értelmezése',
        'Egyszerű levelek megfogalmazása',
        'Ötletelés családi és otthoni helyzetekre',
        'Biztonságos és tudatos használat',
      ]}
      modules={[
        'AI a konyhában és otthon',
        'Tervezés és szervezés AI-val',
        'Tanulás és önfejlesztés',
        'Ügyintézés és levelezés',
        'Biztonság és tudatosság',
      ]}
      result="A tanfolyam végére látni fogod, hogy az AI nem bonyolult varázslat, hanem egy jól használható digitális segítőtárs."
      whyNow="Az AI ma már nemcsak a munkahelyen, hanem az otthoni mindennapokban is egyszerűbbé teheti az életed."
      faq={[
        { question: 'Kell hozzá technikai tudás?', answer: 'Nem, teljesen kezdőknek is érthetően mutatjuk meg.' },
        { question: 'Biztonságos az AI használata otthon?', answer: 'Igen, és pont ezt is megtanítjuk – tudatos, biztonságos használatot.' },
      ]}
      ctaLabel="Érdekel az AI otthon"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80"}
      courseSlug="ai-otthon"
      relatedCourses={[
        { label: 'AI alapozás', path: '/ai-alapozas' },
        { label: 'AI a munkában', path: '/ai-a-munkaban' },
      ]}
    />
  );
}