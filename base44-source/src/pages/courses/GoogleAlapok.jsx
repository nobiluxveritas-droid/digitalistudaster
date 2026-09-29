import React from 'react';
import { Globe } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function GoogleAlapok() {
  return (
    <CourseLandingTemplate
      icon={Globe}
      title="Google-alapok tanfolyam"
      promise="Ismerd meg és használd magabiztosan a Google legfontosabb eszközeit."
      subtitle="Gmail, Drive, Chrome, YouTube, Meet, Naptár, Térkép és Fordító – érthetően, lépésről lépésre."
      audience={[
        'Teljesen kezdőknek, akik most ismerkednek a Google-lal',
        'Újrakezdőknek, akik korábban már próbálkoztak',
        'Idősebb felhasználóknak',
        'Kisvállalkozóknak, akik hatékonyabban szeretnék használni a Google-eszközöket',
        'Mindenkinek, aki elveszettnek érzi magát a Google-univerzumban',
      ]}
      problem="A Google rengeteg hasznos eszközt kínál, de ha senki nem mutatja meg, hogyan működnek, könnyen elveszhetsz bennük. Ez a tanfolyam pont erre ad megoldást."
      learnings={[
        'Gmail: e-mailek küldése, rendszerezése, címkék használata',
        'Google Drive: fájlok tárolása, megosztása, szervezése',
        'Google Chrome: hatékony böngészés, könyvjelzők, bővítmények',
        'YouTube: keresés, lejátszási listák, beállítások',
        'Google Meet: online megbeszélések, videóhívások',
        'Google Naptár: időpontok, emlékeztetők, események kezelése',
        'Google Térkép: navigáció, helyek mentése, Street View',
        'Google Fordító: szövegek, weboldalak, beszéd fordítása',
      ]}
      modules={[
        'Gmail modul',
        'Google Drive modul',
        'Google Chrome modul',
        'YouTube modul',
        'Google Meet és Naptár modul',
        'Google Térkép és Fordító modul',
        'Összegzés: Google All In',
      ]}
      result="A tanfolyam végére magabiztosan fogod használni a Google legfontosabb eszközeit – legyen szó e-mailezésről, fájlkezelésről, videóhívásokról vagy navigációról."
      whyNow="A Google-eszközök nélkül ma már szinte lehetetlen hatékonyan intézni a mindennapi digitális feladatokat. Minél hamarabb megtanulod használni, annál hamarabb lesz könnyebb a mindennapod."
      faq={[
        { question: 'Kell hozzá Google-fiók?', answer: 'Igen, de segítünk létrehozni, ha még nincs.' },
        { question: 'Mennyire kezdő a tanfolyam?', answer: 'Teljesen az elejéről indul, semmilyen előzetes tudás nem szükséges.' },
        { question: 'Kapok hozzáférést a modulokhoz?', answer: 'Igen, a tanfolyam elvégzése után is visszanézheted az anyagokat.' },
      ]}
      ctaLabel="Érdekel a Google-alapok"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800&q=80"}
      courseSlug="google-all-in"
      relatedCourses={[
        { label: 'Számítógépes alapismeretek', path: '/szamitogepes-alapok' },
        { label: 'Canva képzések', path: '/canva' },
        { label: 'AI alapozás', path: '/ai-alapozas' },
      ]}
    />
  );
}