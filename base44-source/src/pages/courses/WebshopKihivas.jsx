import React from 'react';
import { ShoppingCart } from 'lucide-react';
import CourseLandingTemplate from '../../components/shared/CourseLandingTemplate';

export default function WebshopKihivas() {
  return (
    <CourseLandingTemplate
      icon={ShoppingCart}
      title="Webshopindítás – 10 napos kihívás"
      promise="Indítsd el a saját webshopodat 10 nap alatt, lépésről lépésre."
      subtitle="Gyakorlati kihívás, amellyel 10 nap alatt eljutsz a nulláról a működő webshopig – még ha most először csinálod."
      audience={[
        'Induló vállalkozóknak',
        'Kézműveseknek, szolgáltatóknak, alkotóknak',
        'Akik online szeretnének értékesíteni',
        'Akik már gondolkodtak webshopon, de nem tudták, hol kezdjék',
      ]}
      problem="A webshopindítás sokaknak bonyolultnak tűnik. De ha valaki lépésről lépésre megmutatja, hogyan csináld, 10 nap alatt el is készülhet."
      learnings={[
        'Platform kiválasztása és regisztráció',
        'Bolt struktúra kialakítása',
        'Termékek feltöltése',
        'Szállítás és fizetés beállítása',
        'Design és megjelenés',
        'Alapvető marketing beállítások',
        'Induló tartalmak elkészítése',
        'Webshop elindítása',
      ]}
      modules={[
        '1. nap: Platform kiválasztás és regisztráció',
        '2. nap: Bolt struktúra és kategóriák',
        '3-4. nap: Termékek feltöltése',
        '5. nap: Szállítás és fizetés',
        '6-7. nap: Design és tartalom',
        '8. nap: Marketing és SEO alapok',
        '9. nap: Tesztelés',
        '10. nap: Elindítás!',
      ]}
      result="A kihívás végére lesz egy működő webshopod, amit azonnal elkezdhetsz használni."
      whyNow="Az online értékesítés nem luxus, hanem lehetőség. Minél hamarabb elindulsz, annál hamarabb kezdhetnek jönni az első rendelések."
      faq={[
        { question: 'Milyen platformon készül a webshop?', answer: 'A kihívás elsősorban az UNAS rendszerre épül, de a logika más platformon is alkalmazható.' },
        { question: 'Kell hozzá technikai tudás?', answer: 'Nem, mindent lépésről lépésre mutatunk.' },
      ]}
      ctaLabel="Érdekel a webshop kihívás"
      ctaPath="/kapcsolat"
      image={"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"}
      courseSlug="webshop-kihivas"
      relatedCourses={[
        { label: 'Vállalkozói digitális alapok', path: '/vallalkozoi-digitalis-alapok' },
        { label: 'Webshopkészítés', path: '/webshop-keszites' },
      ]}
    />
  );
}