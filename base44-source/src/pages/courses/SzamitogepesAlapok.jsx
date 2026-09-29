import React from 'react';
import { Monitor } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function SzamitogepesAlapok() {
  return (
    <CourseLandingTemplate
      icon={Monitor}
      title="Számítógépes alapismeretek"
      promise="A magabiztos géphasználat alapjai – érthetően, türelemmel."
      subtitle="Nem kell informatikusnak lenned ahhoz, hogy magabiztosan használd a számítógéped. Ezen a tanfolyamon lépésről lépésre megtanulod azokat az alapokat, amelyekkel könnyebbé válik a munka, az ügyintézés és a mindennapi online jelenlét."
      audience={[
        'Teljesen kezdőknek',
        'Idősebb felhasználóknak',
        'Újrakezdőknek, akik bizonytalanok a géphasználatban',
        'Mindenkinek, aki szeretné megérteni a számítógép működését',
      ]}
      problem="Sokan azért kerülik a számítógépet, mert félnek, hogy elrontanak valamit. Ez a tanfolyam nyugodt tempóban, érthetően mutatja meg a legfontosabb dolgokat."
      learnings={[
        'Fájlok és mappák kezelése',
        'Alapvető beállítások megismerése',
        'Internet és böngésző használata',
        'E-mail fiók beállítása és kezelése',
        'Dokumentumok létrehozása és mentése',
        'Online biztonság alapjai',
        'Nyomtatás és képernyőkép készítés',
        'Alapvető hibaelhárítás',
      ]}
      modules={[
        'A számítógép felépítése és kezelése',
        'Fájlkezelés és rendszerezés',
        'Internet és böngészés',
        'E-mail használat',
        'Dokumentumkészítés alapok',
        'Online biztonság és adatvédelem',
      ]}
      result="A tanfolyam végére magabiztosan kezeled a számítógéped – fájlokat mentesz, e-mailt küldesz, netezni tudsz, és nem érzed magad elveszettnek a digitális világban."
      whyNow="A digitális alapok nélkül egyre nehezebb lépést tartani. Most az a legjobb pillanat, hogy megtanuld az alapokat."
      faq={[
        { question: 'Teljesen az elejéről indul?', answer: 'Igen, semmilyen előzetes tudás nem szükséges.' },
        { question: 'Macre is vonatkozik?', answer: 'A tanfolyam elsősorban Windows-alapú, de az alapelvek mindenhol hasonlóak.' },
      ]}
      ctaLabel="Érdekel a számítógépes alapok"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=800&q=80"}
      courseSlug="windows-mac-alapismeretek"
      relatedCourses={[
        { label: 'Google-alapok', path: '/google-alapok' },
        { label: 'iOS / Android', path: '/ios-android' },
      ]}
    />
  );
}