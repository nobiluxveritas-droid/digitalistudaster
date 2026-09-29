import React from 'react';
import { Smartphone } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function IosAndroid() {
  return (
    <CourseLandingTemplate
      icon={Smartphone}
      title="iOS és Android alapismeretek"
      promise="Tedd magabiztossá magad a telefonod használatában."
      subtitle="Legyen iPhone-od vagy Androidod – lépésről lépésre megmutatjuk a legfontosabb beállításokat, appokat és funkciókat."
      audience={[
        'Idősebb felhasználóknak',
        'Kezdőknek, akik most kaptak okostelefont',
        'Újrakezdőknek, akik új telefont vásároltak',
        'Mindenkinek, aki szeretné jobban kihasználni a telefonját',
      ]}
      problem="A telefonod sokkal többre képes, mint gondolnád – de ha senki nem mutatja meg, hogyan használd, csak telefonálásra és üzengetésre fog kelleni."
      learnings={[
        'Alapvető beállítások: Wi-Fi, értesítések, képernyő',
        'Appok letöltése, frissítése, törlése',
        'Fotók készítése, rendszerezése, megosztása',
        'Üzenetek és e-mailek kezelése',
        'Naptár és emlékeztetők használata',
        'Biztonság: jelkód, Face ID, biztonsági mentés',
        'Internet és böngészés telefonon',
        'Hasznos appok a mindennapokhoz',
      ]}
      modules={[
        'iPhone (iOS) alapismeretek',
        'Android alapismeretek',
        'Közös modul: appok, fotók, biztonság',
      ]}
      result="A tanfolyam végére magabiztosan használod a telefonodat – a beállításoktól az appokon át a fotókig és a biztonságig."
      whyNow="A telefonod a legfontosabb digitális eszközöd. Minél jobban ismered, annál többet nyersz vele a mindennapokban."
      faq={[
        { question: 'iPhone-ra és Androidra is vonatkozik?', answer: 'Igen, mindkét rendszert külön-külön érintjük.' },
        { question: 'Kell hozzá új telefon?', answer: 'Nem, bármilyen okostelefon megfelel.' },
      ]}
      ctaLabel="Érdekel a mobilos tanfolyam"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"}
      courseSlug="android-iphone-alapismeretek"
      relatedCourses={[
        { label: 'Számítógépes alapismeretek', path: '/szamitogepes-alapok' },
        { label: 'Google-alapok', path: '/google-alapok' },
      ]}
    />
  );
}