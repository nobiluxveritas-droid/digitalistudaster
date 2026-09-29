// Enhanced cikkek - 2. kötet (AI + Google kategóriák)
// Új pszichomarketinges sablon: heroImage, empathyIntro, funFacts, infographic, checklist, section images, relatedOfferings

export const ENHANCED_ARTICLES_BATCH2 = [
  // ─── 1. MI AZ A CHATGPT ─────────────────────────────────────
  {
    id: 'mi-az-a-chatgpt',
    slug: 'mi-az-a-chatgpt-es-hogyan-segithet-vallalkozasodban',
    category: 'AI érthetően',
    title: 'Mi az a ChatGPT, és hogyan segíthet a vállalkozásodban?',
    excerpt: 'Hallottad már a nevet, de nem tudod, mire jó? Mutatjuk, hogyan tud az AI valóban segíteni egy kis vállalkozásnak - felesleges technikai zsargon nélkül.',
    readTime: '6 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/d0765d8c3_21-chatgpt-vallalkozoknak-attekinto-grafika-fekvo.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/d0765d8c3_21-chatgpt-vallalkozoknak-attekinto-grafika-fekvo.png',
      alt: 'ChatGPT áttekintő grafika vállalkozóknak: szövegírás, ötletelés, ügyfélkommunikáció és rendszerezés',
      aspectRatio: '16:9',
    },
    seoTitle: 'Mi az a ChatGPT és hogyan segíthet vállalkozásodban? | Digitális TudásTér',
    metaTitle: 'Mi az a ChatGPT, és hogyan segíthet a vállalkozásodban?',
    metaDesc: 'Mi az a ChatGPT és hogyan segíthet a vállalkozásodban? Érthető, gyakorlati útmutató szövegíráshoz, ötleteléshez, ügyfélkommunikációhoz és rendszerezéshez.',
    metaDescription: 'Mi az a ChatGPT és hogyan segíthet a vállalkozásodban? Érthető, gyakorlati útmutató szövegíráshoz, ötleteléshez, ügyfélkommunikációhoz és rendszerezéshez.',
    intro: 'Lehet, hogy már sokszor hallottad a ChatGPT nevét. Kollégák emlegetik, újságok írnak róla, valaki az ismerősei közül "már mindent ezzel csinál". De te még mindig nem tudod pontosan, mi ez, mire jó, és hogy neked - egy kisebb vállalkozásnak vagy magánszemélynek - megéri-e egyáltalán foglalkozni vele. Ez a cikk neked szól.',
    empathyIntro: 'Ha azt érzed, hogy mindenki már tudja, mi az a ChatGPT, csak te maradtál le - ez teljesen normális. A legtöbb ember csak a nevet hallotta, de sosem ült le ténylegesen kipróbálni. Nem azért, mert nem érdekli, hanem mert nem tudja, mit írjon be, és fél a "hibás" használatól. Nem vagy lemaradva. Az AI azoknak sem "már tudják" - akik használják, azok is folyamatosan tanulják.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A ChatGPT 2 hónap alatt ért el 100 millió felhasználót - a TikToknak 9 hónap kellett, az Instagramnak 2,5 év.',
      },
      {
        title: 'Fun fact',
        text: 'Nem kell "jól kérdezni" - elég leírni, amit gondolsz, magyarul. Az AI az egyszerű, hétköznapi nyelvet is megérti.',
      },
    ],
    sections: [
      {
        heading: 'Első lépés: mi is az a ChatGPT valójában?',
        content: `A ChatGPT egy mesterséges intelligencia alapú szöveg- és beszélgetőprogram. Az OpenAI nevű cég fejlesztette, és lényegében azt tudja, hogy emberszerűen válaszol a kérdéseidre, segít szövegeket írni, ötleteket generálni, magyarázatokat adni, feladatokat elvégezni - és mindezt természetes, köznapi magyarul (vagy bármely más nyelven) teszi.

Nem egy keresőmotor. Nem egy lexikon. Hanem egy intelligens "asszisztens", akivel párbeszédet folytatsz, és aki reagál arra, amit mondasz.

Gondolj rá úgy, mint egy nagyon olvasott, türelmes kolléga, aki soha nem fárad el, nem ítélkezik, és mindig rendelkezésre áll - még éjjel kettőkor is.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/0fb8dbdb0_26-chatgpt-tartalomkeszites-vallalkozoknak-fekvo.png',
          alt: 'Vállalkozó egy konkrét feladatot fogalmaz meg a ChatGPT számára a laptop képernyőjén',
          revealDirection: 'right',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Mire tudod használni a mindennapi vállalkozói életben?',
        content: `Rengetegen azt hiszik, hogy a ChatGPT csak programozóknak vagy "tech srácoknak" való. Ez tévedés. Nézzük meg, mit tud egy egyszerű kisvállalkozó is napi szinten:

**Szövegírás és kommunikáció:** Írasd meg vele a közösségi médiás bejegyzéseidet, az e-mail sablonokat, az ajánlatleveleidet vagy a weboldal szövegét. Csak mondj el pár mondatot arról, mit szeretnél, és ő megfogalmazza - elegánsan, érthetően.

**Ötletelés:** Nem tudsz jó ajánlatot kigondolni? Nem jut eszedbe, mit posztolj? Kérdezd meg a ChatGPT-t. Adj néhány kiindulópontot, és percek alatt 10 ötletet kapsz, amiből kiválaszthatod a legjobbat.

**Válaszadás ügyfeleknek:** Írasd meg vele az ügyfélszolgálati válaszokat, az GYIK-ot a weboldaladra, vagy éppen az elutasítás diplomatikus megfogalmazását.

**Fordítás és nyelvhelyesség:** Ha nem vagy biztos egy mondat helyességében, egyszerűen kérdezd meg: "Helyesen van ez a mondat?" - és azonnal kapsz visszajelzést.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/d8ebaf2b0_generated_image.png',
          alt: 'Ötletből szerkesztett szöveg készül: vállalkozó laptop előtt, kávéscsésze és jegyzetek az asztalon',
          revealDirection: 'left',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Mitől félnek az emberek, és mi az igazság?',
        content: `Sokan attól tartanak, hogy a ChatGPT "elveszi a munkájukat", vagy hogy az általa írt szövegek hamisak, megbízhatatlanok. Ezek az aggodalmak részben érthetőek, de nem teljesen megalapozottak.

**A félelem:** "Ha AI ír helyettem, az nem hiteles."
**A valóság:** A ChatGPT az alapot adja, te pedig testreszabod. A hangodat, az értékeidet, a személyiségedet te viszed bele. Ő a "vázlat", te a "végeredmény".

**A félelem:** "Biztos tele lesz hibákkal."
**A valóság:** Tényleg előfordul, hogy pontatlan információt ad - ezért fontos, hogy te mindig ellenőrizd, amit kiadod a kezedből. Nem helyettesíti a szakértelmedet, hanem kiegészíti.

**A félelem:** "Nem értek hozzá, biztos bonyolult."
**A valóság:** Annyi az egész, hogy bemész a chat.openai.com oldalra, regisztrálsz (ingyenes), és elkezdesz írni - magyarul. Ennyi.`,
      },
      {
        heading: 'Hogyan kezdd el? Egy egyszerű próba, amit ma elvégezhetsz',
        content: `Ha még sosem próbáltad, itt egy egyszerű feladat, amivel ma el lehet kezdeni:

1. Menj a **chat.openai.com** oldalra és regisztrálj ingyenesen.
2. Írj be valamit, ami jelenleg bosszantó vagy nehézkes a munkádban. Például: *"Szeretnék egy rövid Facebook-bejegyzést írni, amellyel bemutatom az új szolgáltatásomat. A szolgáltatás neve: [X], és a célközönség: [Y]. Segíts megfogalmazni 3 verzióban."*
3. Nézd meg, mit kapsz. Módosíts, kérj alternatívákat, finomítsd.

Garantáljuk, hogy az első 15 perc után már nem lesz ismeretlen az eszköz - és talán már egy hasznosítható szöveggel is gazdagabb leszel.`,
      },
      {
        heading: 'A ChatGPT korlátai - amikkel érdemes tisztában lenni',
        content: `Az AI nem mindenható. Vannak területek, ahol korlátai vannak:

- **Nem ismeri a legfrissebb eseményeket** (hacsak nem internetkapcsolatos verzióval dolgozol)
- **Előfordulhatnak pontatlanságok**, különösen jogszabályi, orvosi vagy pénzügyi kérdéseknél
- **Nem helyettesíti az emberi ítélőképességet** - a döntéseket mindig neked kell meghozni
- **Nem ismer téged személyesen** - mindig add meg a kontextust, ha releváns

Ezekkel együtt is az egyik leghasznosabb eszköz, amit egy vállalkozó ma ingyen elérhet.`,
      },
      {
        heading: 'Összefoglalás: érdemes belevágni?',
        content: `Igen - különösen, ha kisvállalkozóként egyedül dolgozol, és nincs copywritered, marketingesed, asszisztensed. A ChatGPT pont ezt az ürességet tudja betölteni: az "időhiányos egyszemélyes csapat" melletti intelligens segítő szerepét.

Nem kell mindent másnak adnod ki, és nem kell mindent egyedül kitalálnod. Próbáld ki - és nézd meg, hol tud valóban tehermentesíteni a napi rutinban.`,
      },
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5715abf61_mi-az-a-chatgpt-es-hogyan-segithet-vallalkozasodban-04-infografika-chatgpt-hasznalati-teruletek-kisvallalko.jpg',
      alt: 'Infografika: ChatGPT használati területek vállalkozóknak - szövegírás, ötletelés, ügyfélkommunikáció, rendszerezés, tanulás',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Menj a chat.openai.com oldalra és regisztrálj ingyenesen',
        'Írj be egy konkrét feladatot: "írj egy rövid Facebook-posztot az új szolgáltatásomról"',
        'Módosítsd az eredményt - kérj más stílust, hosszabbat, rövidebbet',
        'Mentsd el a legjobb verziót, és használd fel a holnapi poszthoz',
      ],
    },
    cta: {
      text: 'Megtanulnád a ChatGPT-t és az AI eszközöket használni?',
      subtitle: 'Az AI Alapozó és az AI a Munkában képzés lépésről lépésre, magyarul, emberi nyelven megmutatja.',
      buttons: [
        { link: '/ai-alapozas', label: 'AI Alapozó tanfolyam' },
        { link: '/ai-a-munkaban', label: 'AI a Munkában tanfolyam' },
      ],
    },
    relatedOfferings: [
      { title: 'AI Alapozó', link: '/tanfolyamok/ai-alapozo', type: 'course' },
      { title: 'AI a Munkában', link: '/tanfolyamok/ai-a-munkaban', type: 'course' },
      { title: 'AI Otthon', link: '/tanfolyamok/ai-otthon', type: 'course' },
    ],
    related: ['5-modja-ahogy-az-ai-megkonnyi', 'ai-vs-emberek-mitol-felsz', 'hogyan-automatizald-az-ugyfelkezelesed'],
  },

  // ─── 2. 5 MÓDJA AHOGY AZ AI MEGKÖNNYÍTI ─────────────────────
  {
    id: '5-modja-ahogy-az-ai-megkonnyi',
    slug: '5-modja-ahogy-az-ai-megkonnyi-a-mindennapjaidat',
    category: 'AI érthetően',
    title: '5 módja, ahogy az AI megkönnyítheti a mindennapjaidat',
    excerpt: 'Konkrét, gyakorlati példák arra, hogyan spórolhat időt és energiát egy kisvállalkozónak az AI - ma, ingyen, azonnal.',
    readTime: '5 perc',
    image: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/dcbe17e59_generated_image.png',
    heroImage: {
      url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/dcbe17e59_generated_image.png',
      alt: 'Magyar kisvállalkozó AI segítségével rendszerezi a napi feladatait laptopján, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: '5 módja, ahogy az AI megkönnyítheti a mindennapjaidat | Digitális TudásTér',
    metaTitle: '5 módja, ahogy az AI megkönnyítheti a mindennapjaidat',
    metaDesc: '5 gyakorlati terület, ahol az AI ma is segíthet a kisvállalkozónak: szövegírás, ügyfélkommunikáció, ötletelés, tanulás és marketing — ingyen és azonnal.',
    metaDescription: '5 gyakorlati terület, ahol az AI ma is segíthet a kisvállalkozónak: szövegírás, ügyfélkommunikáció, ötletelés, tanulás és marketing — ingyen és azonnal.',
    intro: 'Az AI-ról sokan úgy beszélnek, mintha egy jövőbeli dolog lenne. Pedig már ma is itt van - és egy átlagos kisvállalkozó is rengeteg időt és energiát tud spórolni vele, ha tudja, mire használja. Összeszedtük az 5 leggyakorlatibb felhasználási területet.',
    empathyIntro: 'Ha úgy érzed, hogy az AI "másnak való" - a tech cégeknek, a nagy vállalatoknak, azoknak, akik "értenek hozzá" -, akkor ez a cikk pont neked szól. Nem kell programozónak lenned. Nem kell tech cégnek. Csak annyit kell tudnod, mire szeretnéd használni - és a maradékot az AI megcsinálja helyetted. Az 5 terület, amit bemutatunk, mindegyike ma, ingyen, azonnal elérhető.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'Egy átlagos kisvállalkozó heti 8-10 órát tölt szövegírással és kommunikációval. Az AI ezt 2-3 órára csökkentheti.',
      },
      {
        title: 'Fun fact',
        text: 'Az AI nem azért gyorsabb, mert "okosabb" - hanem azért, mert nem gondolkodik azon, hol kezdje. Te megadsz neki egy irányt, ő pedig elindul.',
      },
    ],
    sections: [
      {
        heading: '1. Szövegírás: vége a papír előtti üres nézésnek',
        content: `Mennyit töltesz azzal, hogy megpróbálsz "jól fogalmazni"? Egy email megírása, egy közösségi poszt összerakása, egy ajánlat megfogalmazása - mind időt rabolnak. Az AI ebben az első pillanattól segít.

Írd be, mit szeretnél közölni (pár mondatban, magyarul, informálisan), és kérd meg, hogy fogalmazza meg üzleti levelezés stílusában, vagy lazán a Facebookra, vagy professzionálisan a weboldalra. 3 verzióban. Aztán válassz.

Egy tapasztalt vállalkozó szerint: *"Mióta ChatGPT-vel kezdem a szövegeket, a felét a idő alatt végzem el, amit korábban rászántam."*`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/b574b1624_25-ai-napi-feladatok-otletek-grafika-fekvo.png',
          alt: 'AI segítségével szövegírás és ügyfélválasz: vállalkozó laptop előtt, napi feladatok és ötletek vizuálisan',
          revealDirection: 'right',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: '2. Ügyfélkommunikáció: sablonok, amik valóban emberiek',
        content: `A legtöbb vállalkozónak van 5-10 olyan email-szituáció, ami visszatérően megjelenik: ajánlatkérésre válasz, fizetési emlékeztető, elutasítás, köszönet a megrendelésért, reklamáció kezelése.

Ezeket egyszer, jól megcsinálod az AI-val - és utána csak néhány sort személyre szabsz. Nem kell minden egyes alkalommal nulláról kezdeni. Az AI segít abban, hogy a sablon ne is tűnjön sablonnak: természetes, meleg, mégis professzionális legyen.`,
      },
      {
        heading: '3. Ötletelés és tartalomterv: ne egyedül üljél az üres lappal',
        content: `Milyen posztokat írjak a következő hónapban? Milyen ajánlatot csináljak? Milyen témákra keresnek az ügyfeleim? Mit kérdeznek tőlem leggyakrabban?

Ezekre a kérdésekre az AI perceken belül ad ötleteket - ha jól kérdezed. Mondd el, mi a vállalkozásod, ki a célközönséged, és kérd egy 4 hetes tartalomterv vázlatát. Nem lesz tökéletes elsőre - de el fog indítani, és már nem kell az üres lappal küzdened.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/106eb4549_generated_image.png',
          alt: 'Ötletelés és heti tartalomterv: asztal naptártervezővel, jegyzetekkel és laptoppal',
          revealDirection: 'left',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: '4. Tanulás és utánajárás: megérteni bármit, gyorsan',
        content: `Nem értesz valami adózási kérdéshez? Nem tudsz dönteni két platform között? Hallottál valamit a GDPR-ról, de nem tudod, mi az pontosat?

Az AI kiváló "oktatóeszköz": egyszerű, érthető magyarázatot ad bármilyen komplex témáról - az odakerülő a szintedhez igazodva. Mondd meg, hogy "kezdőként, egyszerűen" szeretnél valamit megérteni, és más hangnemben fog válaszolni, mint ha szakembernek írna.

Természetesen jogi vagy pénzügyi döntéseknél mindig kérj szakemberi véleményt is - de az előzetes tájékozódáshoz az AI kiválóan megfelel.`,
      },
      {
        heading: '5. Weboldal és marketing szövegek: amik tényleg eladnak',
        content: `A "Rólunk" szöveg, az "Ajánlataink" oldal, az "Elvállalt munkák" bemutató - ezeket sokan éveken át halogatják, mert "nem jön ki belőlük jó szöveg". Az AI segít nekiindulni.

Mondd el az AI-nak: ki vagy, mit csinálsz, kinek, miben vagy más a többiektől - és kérd meg, hogy írjon egy bemutatkozó szöveget a weboldaladra. Aztán finomítsd a saját hangodra. Ez nem "csalás" - ez okos eszközhasználat.`,
      },
      {
        heading: 'Összefoglalás: az AI nem ellenséged, hanem a kollégád',
        content: `A mesterséges intelligencia nem elveszi a munkádat, hanem megsokszorozza a kapacitásodat. Ott segít, ahol eddig egyedül küzdöttél: szövegírásban, kommunikációban, ötletelésben, tanulásban és marketing tartalmak elkészítésében.

Kezdj el kis lépésekkel - és hamarosan rájössz, hogy nem is tudsz nélküle élni.`,
      },
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/4b66ef636_5-modja-ahogy-az-ai-megkonnyi-a-mindennapjaidat-04-infografika-5-terulet-ahol-az-ai-segit-szovegiras-ug.jpg',
      alt: 'Infografika: 5 terület, ahol az AI segít — szövegírás, ügyfélkommunikáció, ötletelés, tanulás, marketing',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Válaszd ki a 4 leggyakoribb email-típust, amit a héten írtál',
        'Kérd meg a ChatGPT-t, hogy írjon belőlük sablonokat',
        'Mentsd el a sablonokat egy dokumentumba',
        'A holnapi emailnél használd az egyiket - és nézd meg, mennyi időt spóroltál',
      ],
    },
    cta: {
      text: 'Érdekel az AI a munkában?',
      subtitle: 'Az AI a Munkában képzés és az AI automatizációs felmérő gyakorlati példákkal mutatja meg, hol és hogyan spórolj időt.',
      buttons: [
        { link: '/ai-a-munkaban', label: 'AI a munkában tanfolyam' },
        { link: '/ai-automatizacio-felmero', label: 'AI automatizációs felmérő' },
      ],
    },
    relatedOfferings: [
      { title: 'AI a Munkában', link: '/tanfolyamok/ai-a-munkaban', type: 'course' },
      { title: 'AI Alapozó', link: '/tanfolyamok/ai-alapozo', type: 'course' },
      { title: 'AI Automatizációs felmérő', link: '/ai-automatizacio-felmero', type: 'survey' },
    ],
    related: ['mi-az-a-chatgpt', 'ai-vs-emberek-mitol-felsz', 'hogyan-automatizald-az-ugyfelkezelesed'],
  },

  // ─── 3. HOGYAN TALÁLJANAK RÁD A GOOGLE-BAN ───────────────────
  {
    id: 'hogyan-talaljanak-rad-google-ban',
    slug: 'hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok',
    category: 'Google tippek',
    title: 'Hogyan találjanak rád a Google-ban? Helyi SEO alapok kisvállalkozóknak',
    excerpt: 'Ha valakinél helyi vállalkozást keres a Google-ban, és te nem jelensz meg - vevőket veszítesz. Mutatjuk, mit tehetsz egyszerűen és ingyen.',
    readTime: '8 perc',
    image: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/e948d4eea_generated_image.png',
    heroImage: {
      url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/e948d4eea_generated_image.png',
      alt: 'Magyar helyi vállalkozás megjelenése térképes keresésben mobilon, képbe égetett felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'Hogyan találjanak rád a Google-ban? Helyi SEO alapok | Digitális TudásTér',
    metaTitle: 'Hogyan találjanak rád a Google-ban? Helyi SEO alapok',
    metaDesc: 'Helyi SEO alapok kisvállalkozóknak: Google Cégprofil beállítása, vélemények gyűjtése, kulcsszavak és weboldaloptimalizálás — érthetően, lépésről lépésre.',
    metaDescription: 'Helyi SEO alapok kisvállalkozóknak: Google Cégprofil beállítása, vélemények gyűjtése, kulcsszavak és weboldaloptimalizálás — érthetően, lépésről lépésre.',
    intro: 'Valaki beírja a Google-ba: "fodrász Budapest XIII. kerület" vagy "számviteli iroda Győr". A találatok megjelennek. A te neved ott van közöttük? Ha nem, akkor a potenciális vevőid máshova mennek - nem mert jobbak a többiek, hanem mert megtalálhatóak. A helyi SEO ezt a problémát oldja meg.',
    empathyIntro: 'Ha azt gondolod, hogy a Google "magától" fog megtalálni - vagy hogy a SEO valami bonyolult, drága dolog, amit csak nagy cégek csinálnak -, akkor nem vagy egyedül. A legtöbb kisvállalkozó pontosan így érzi. De a helyi SEO nem rocket science: a lépések egyszerűek, ingyenesek, és mindegyik külön is érezhető különbséget hoz. Nem kell mindent egyszerre - elég az elsőt megcsinálni ma.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A helyi keresések 46%-a Google térképes találatra irányul. Ha nincs Google Cégprofilod, ezekből kimaradsz.',
      },
      {
        title: 'Fun fact',
        text: 'Az emberek 87%-a elolvassa az online véleményeket vásárlás előtt - a te véleményeid a legjobb ingyenes reklámod.',
      },
    ],
    sections: [
      {
        heading: 'Mi az a helyi SEO, és miért fontos?',
        content: `A SEO (Search Engine Optimization) a keresőoptimalizálás - vagyis az a folyamat, amellyel elérjük, hogy a Google megmutassa a weboldalunkat, amikor valaki releváns dolgot keres. A helyi SEO ennek a helyfüggő verziója: az "XY kerületben", "Budapest" vagy "közelemben" típusú keresésekre optimalizál.

Ez különösen fontos, ha fizikai helyszínnel rendelkezel (üzlet, iroda, szalon, étterem) vagy ha főleg egy adott régióból jönnek az ügyfeleid.

A helyi SEO nem rocket science - de tudni kell, hol kell beavatkozni.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/f4b2457f9_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-02-helyi-seo-fogalma-terkep-es-tu-weboldal-es-google-ta.jpg',
          alt: 'Helyi SEO fogalma: térkép és helyjelző, weboldal és Google találatok összekapcsolva',
          revealDirection: 'right',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Az első és legfontosabb lépés: Google Cégprofil',
        content: `A Google Cégprofil (korábban Google Cégem) az egyik leghatalmasabb ingyenes marketingeszköz, amit kisvállalkozók alig használnak ki.

**Hogyan működik?** Amikor valaki a cégedre, a nevedre, vagy a szakterületed helyi keresésére keres, a Google a találatok mellett egy kis kártya formájában mutatja meg a vállalkozásodat - névvel, telefonszámmal, nyitvatartással, véleményekkel, képekkel.

**Mit kell tenned?**
1. Menj a business.google.com oldalra
2. Regisztráld a vállalkozásodat (vagy igényeld már meglévőt)
3. Töltsd ki a profilt **teljes részletességgel**: cím, telefonszám, weboldal, nyitvatartás, kategóriák
4. Tölts fel minőségi képeket az irodáról, termékekről, csapatról
5. Gyűjts véleményeket (erről külön szólunk)

Egy jól kitöltött Google Cégprofil önmagában is drámaiban javíthatja a helyi láthatóságot.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/46c46f055_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-03-google-business-profil-kartya-a-keresesi-eredmenyek-.jpg',
          alt: 'Google Cégprofil kártya a keresési eredmények mellett: cégadatok, nyitvatartás és vélemények',
          revealDirection: 'left',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Google-vélemények: az egyik legerősebb bizalomépítő eszköz',
        content: `Az emberek 87%-a elolvasta az online véleményeket vásárlás előtt. A helyi keresési találatoknál a véleményszám és az átlagos értékelés **közvetlen rangsorolási tényező**.

**Hogyan gyűjts véleményeket?**
- Kérd személyesen az ügyfeleitől, miután megkapták a szolgáltatást
- Küldd el a Google Cégprofilod közvetlen linkjét (a Google-ban megtalálod)
- Tedd ki a linket emailes aláírásodan, weboldalon, Facebookon
- Reagálj minden véleményre - különösen a negatívakra, udvariasan és konstruktívan

5 őszinte vélemény többet ér, mint 100 fizetett - a Google is érzékeli a hitelességet.`,
      },
      {
        heading: 'Kulcsszavak a weboldalon: mit keres, aki téged keres?',
        content: `A weboldaladnak tartalmaznia kell azokat a szavakat, amelyekre a célközönséged keres. Ez nem varázslat - csak gondolj bele: mit írnál a Google-ba, ha a saját szolgáltatásodat keresnéd?

Néhány tipp:
- Írd le a város vagy kerület nevét a szolgáltatásod mellé (pl. "fodrász Budapest" a weboldalon)
- Legyen egyértelmű a főoldalon, hogy ki vagy, mit csinálsz, és hol
- Írj blogcikkeket a témáidról - minden cikk egy-egy lehetőség, hogy megtaláljanak
- Használj természetes mondatokat, ne tömd tele a szöveget kulcsszavakkal

A Google egyre okosabb: az érthetőséget és az emberi hangot díjazza, nem a kulcsszóhalmozást.`,
      },
      {
        heading: 'Gyors technikai ellenőrzőlista',
        content: `Mielőtt bármilyen haladó SEO-ba fognál, ellenőrizd ezeket:

✅ A weboldalad mobiltelefonon is rendesen jelenik meg?
✅ Gyorsan betölt? (A lassú oldal Google-büntetést kap)
✅ Van-e HTTPS (zár ikon a böngészőben)?
✅ Minden oldalon van egyedi, leíró cím és meta leírás?
✅ Szerepel a pontos cím, telefonszám, email a weboldalon?
✅ Regisztrálva van a Google Search Console-ban?

Ezek mind ingyenesen javíthatóak, és egyenként is érezhető különbséget hoznak.`,
      },
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/061691dd9_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-04-infografika-helyi-seo-lepesei-google-profil-velemeny.jpg',
      alt: 'Infografika: Helyi SEO lépései — Google Cégprofil, kategória, nyitvatartás, képek, vélemények, weboldal',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Menj a business.google.com oldalra és igényeld/hozd létre a céged profilját',
        'Tölts ki minden mezőt: cím, telefon, nyitvatartás, kategória, weboldal',
        'Tölts fel 3-5 minőségi képet a helyszínről vagy a munkádról',
        'Küldj egy emailt a legutóbbi 3 elégedett ügyfelednek, kérd a véleményüket',
      ],
    },
    cta: {
      text: 'Weboldalt szeretnél, ami valóban megtalálható?',
      subtitle: 'A látványterves weboldal-felmérővel személyre szabott javaslatot kapsz, vagy kérj ingyenes konzultációt.',
      buttons: [
        { link: '/latvanyterves-arajanlat', label: 'Weboldal-felmérő kitöltése' },
        { link: '/konzultacio', label: 'Ingyenes konzultáció' },
      ],
    },
    relatedOfferings: [
      { title: 'Weboldal-felmérő', link: '/latvanyterves-arajanlat', type: 'survey' },
      { title: 'Google Alapok tanfolyam', link: '/google-alapok', type: 'course' },
      { title: 'Ingyenes konzultáció', link: '/konzultacio', type: 'service' },
    ],
    related: ['google-workspace-kezdoknek', 'google-drive-docs-sheets', 'miert-nem-eleg-a-facebook'],
  },
];