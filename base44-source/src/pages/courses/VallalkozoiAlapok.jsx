import React from 'react';
import { Briefcase } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function VallalkozoiAlapok() {
  return (
    <CourseLandingTemplate
      icon={Briefcase}
      title="Vállalkozói digitális alapismeretek"
      promise="A legfontosabb digitális készségek induló és fejlődő vállalkozóknak."
      subtitle="Digitális indulócsomag, amellyel magabiztosabban kezeled az online jelenléted, az eszközeidet és a digitális kommunikációdat."
      audience={[
        'Induló vállalkozóknak',
        'Kisvállalkozóknak',
        'Szolgáltatóknak',
        'Egyéni vállalkozóknak',
        'Akik most lépnek be a digitális térbe',
      ]}
      problem="Vállalkozóként rengeteg digitális feladat hárul rád – e-mail, weboldal, közösségi média, dokumentumok. Ha nem látod át, honnan kezdd, ez a tanfolyam pont neked szól."
      learnings={[
        'Digitális jelenlét alapjai',
        'E-mail és kommunikáció kezelése',
        'Fájlok és dokumentumok rendszerezése',
        'Közösségi média alapok',
        'Egyszerű grafikai anyagok készítése',
        'Weboldal és webshop alapfogalmak',
        'Online marketing alapismeretek',
        'Hasznos ingyenes eszközök áttekintése',
      ]}
      modules={[
        'Digitális jelenlét tervezése',
        'Kommunikáció és e-mail',
        'Dokumentumkezelés és fájlok',
        'Közösségi média vállalkozóknak',
        'Vizuális tartalom készítése',
        'Weboldal és webshop alapfogalmak',
        'Marketing és ügyfélszerzés alapok',
      ]}
      result="A tanfolyam végére átlátod a digitális működés alapjait, és magabiztosan tudsz döntéseket hozni a vállalkozásod online jelenlétéről."
      whyNow="Minél hamarabb megérted a digitális eszközöket, annál hamarabb tudsz hatékonyabban dolgozni és több ügyfelet elérni."
      faq={[
        { question: 'Kell hozzá vállalkozás?', answer: 'Nem feltétlenül, de elsősorban vállalkozói szemszögből közelítjük meg a témákat.' },
        { question: 'Más tanfolyamokkal kombinálható?', answer: 'Igen, kiváló alapot ad a Google, Canva és AI tanfolyamok előtt.' },
      ]}
      ctaLabel="Érdekel a vállalkozói csomag"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"}
      courseSlug="vallalkozoi-digitalis-alapok"
      relatedCourses={[
        { label: 'Google-alapok', path: '/google-alapok' },
        { label: 'Canva képzések', path: '/canva' },
        { label: 'AI a munkában', path: '/ai-a-munkaban' },
      ]}
    />
  );
}