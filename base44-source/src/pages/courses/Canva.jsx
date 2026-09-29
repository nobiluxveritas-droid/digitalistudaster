import React from 'react';
import { Palette } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function Canva() {
  return (
    <CourseLandingTemplate
      icon={Palette}
      title="Canva képzések"
      promise="Készíts profi grafikákat, posztokat és anyagokat – tervezői tudás nélkül."
      subtitle="Alapoktól a haladó szintig: tanuld meg, hogyan használd a Canvát a mindennapokban és a vállalkozásodban."
      audience={[
        'Kezdőknek, akik szebb posztokat és anyagokat szeretnének',
        'Vállalkozóknak, akik saját maguk készítenének marketinganyagokat',
        'Közösségi média tartalomkészítőknek',
        'Oktatóknak, adminisztrátoknak',
        'Mindenkinek, aki vizuális tartalmakat szeretne létrehozni',
      ]}
      problem="Nem kell grafikusnak lenned ahhoz, hogy szép vizuális tartalmakat készíts. A Canva pontosan erre való – de kell valaki, aki megmutatja, hogyan érdemes használni."
      learnings={[
        'Canva felület és alapfunkciók megismerése',
        'Sablonok használata és testreszabása',
        'Közösségi média posztok készítése',
        'Prezentációk és dokumentumok tervezése',
        'Brandkit létrehozása és használata',
        'Csapat-funkciók és megosztás',
        'Canva Pro extrák: háttéreltávolítás, animáció, Magic Write',
        'Nyomtatható anyagok készítése',
      ]}
      modules={[
        'Canva alapok: felület, sablonok, szerkesztés',
        'Canva haladó: brandkit, csapat, speciális funkciók',
        'Canva Pro: prémium funkciók és AI eszközök',
      ]}
      result="A tanfolyam végére magabiztosan fogsz grafikákat, posztokat, prezentációkat és dokumentumokat készíteni a Canvában – profi megjelenéssel, egyszerűen."
      whyNow="A vizuális tartalom ma már nem opcionális. Akár vállalkozó vagy, akár személyes márkát építesz – a Canva az egyik leggyorsabb út a profi megjelenéshez."
      faq={[
        { question: 'Kell hozzá Canva Pro előfizetés?', answer: 'Az alapok tanfolyamhoz nem, de a haladó és Pro szinthez ajánlott.' },
        { question: 'Telefonról is használhatom a Canvát?', answer: 'Igen, a Canva mobilon is elérhető, és a tanfolyamban ezt is érintjük.' },
      ]}
      ctaLabel="Érdekel a Canva képzés"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"}
      courseSlug="canva-alapok"
      relatedCourses={[
        { label: 'Google-alapok', path: '/google-alapok' },
        { label: 'Vállalkozói digitális alapok', path: '/vallalkozoi-digitalis-alapok' },
      ]}
    />
  );
}