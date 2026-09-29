/**
 * Pszichomarketingesen frissített Tudástár cikkek.
 * Ezek felülírják az articles.js-ben lévő eredeti cikkeket (id alapján).
 *
 * Minden cikk tartalmaz:
 * - heroImage (alt + aspectRatio)
 * - metaTitle, metaDescription
 * - empathyIntro ("Ha ezt érzed, nem vagy egyedül")
 * - funFacts (görgetésre animálva)
 * - sections (pszichomarketinges szöveg, "—" helyett "-")
 * - infographic kép
 * - checklist ("Ezt próbáld ki ma")
 * - cta (subtitle + buttons)
 * - relatedOfferings (DTT képzések, felmérők, szolgáltatások)
 * - fbPost (másolható Facebook poszt szöveg)
 */

export const ENHANCED_ARTICLES = [
  // ─── 1. AI VS EMBEREK ──────────────────────────────────────────
  {
    id: 'ai-vs-emberek-mitol-felsz',
    slug: 'ai-vs-emberek-mitol-felsz-es-miert-nem-kell',
    category: 'AI érthetően',
    title: 'AI vs. emberek - mitől félsz, és miért nem kell?',
    excerpt: 'Mindenki AI-ról beszél, te meg még azt sem tudod, hol kezdd? Nem vagy lemaradva. Az AI nem elveszi az értékedet, hanem felnagyíthatja, amit jól tudsz.',
    readTime: '7 perc',
    image: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/31cf03588_generated_image.png',
    heroImage: {
      url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/31cf03588_generated_image.png',
      alt: 'Ember és AI együttműködése: természetes, bizalomépítő jelenet, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'AI vs. emberek - mitől félünk, és miért nem kell? | Digitális TudásTér',
    metaTitle: 'AI vs. emberek - mitől félünk, és miért nem kell?',
    metaDesc: 'AI vs. emberek: mitől félünk és miért nem kell? Érthető, gyakorlati útmutató arról, hogyan segíthet az AI a munkában félelem nélkül.',
    metaDescription: 'AI vs. emberek: mitől félünk és miért nem kell? Érthető, gyakorlati útmutató arról, hogyan segíthet az AI a munkában félelem nélkül.',
    intro: 'Ismerős, amikor mindenki AI-ról beszél, te meg még azt sem tudod pontosan, hol kezdd? Nyugodj meg - ez teljesen normális. Nem késtél le semmiről. Az AI nem azért van, hogy helyetted gondolkodjon, hanem azért, hogy melletted dolgozzon. Ha megtanulod használni, nem elviszi az értékedet, hanem felnagyítja azt, amit már amúgy is jól csinálsz.',
    empathyIntro: 'Ha ezt érzed, nem vagy egyedül. A legtöbb ember első reakciója az AI-ra valami kellemetlen bizonytalanság. Nem tudod, mit vársz tőle, nem tudod, mit írj be, és titkon azon gondolkozol, vajon lemaradtál-e már a többiektől. A válasz: nem. Még pontosan jókor vagy. Az AI nem attól működik jól, hogy valaki okosabb nálad, hanem attól, hogy te pontosabban kéred meg arra, amiben segítenie kell.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'Az AI nem attól működik jól, hogy okosabb nálad, hanem attól, hogy te pontosabban kéred meg arra, amiben segítenie kell.',
      },
    ],
    sections: [
      {
        heading: '"Elveszi a munkám?" - nem úgy, ahogy gondolod',
        content: `Ez a leggyakoribb félelem, és van is benne valami - de nem úgy, ahogy képzeled.

Igen, az AI átvesz bizonyos ismétlődő, rutinfeladatokat. Ha a munkád 80%-a olyasmi, amit egy gép is elvégezhetne, akkor érdemes elgondolkodni. De a valóság az, hogy a legtöbb ember munkájának van egy emberi, kreatív, kapcsolati vagy döntéshozó része, amit az AI egyelőre nem tud pótolni.

A technológia mindig átalakított foglalkozásokat - de közben újakat is teremtett. Az írógép eltüntette a "kézírás-specialistákat", de megteremtette a titkárok, szerkesztők, kiadók egész iparágát. Az AI pontosan ezt csinálja most.

**Amit érdemes magadtól megkérdezni:** "Ha az AI elvégzi a rutinfeladataimat, én mire tudnék fókuszálni, ami igazán értéket teremt?"`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/2e0aab41a_29-ai-es-ember-egyuttmukodes-grafika-fekvo.png',
          alt: 'AI és ember együttműködése: félelmek és valóság összehasonlítása vizuálisan',
          revealDirection: 'right',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'AI mint segítőtárs - nem ellenfél',
        content: `Próbáld meg úgy gondolni az AI-ra, mint egy nagyon türelmes kollégára, aki soha nem fárad el, nem ítélkezik, és mindig rendelkezésre áll - még éjjel kettőkor is.

**Ötletelés:** Nem jut eszedbe, mit posztolj? Adj néhány kiindulópontot, és percek alatt 10 ötletet kapsz.

**Szövegírás:** Írasd meg vele a közösségi posztjaidat, e-mail sablonjaidat, ajánlatleveleidet. Csak mondd el, mit szeretnél, és ő megfogalmazza - elegánsan, érthetően.

**Adminisztráció:** Rendszerezd a gondolataidat, foglald össze a hosszú e-maileket, készíts vázlatot egy dokumentumhoz.

**Ügyfélszolgálat:** Írasd meg vele a válaszokat a gyakori kérdésekre, vagy a GYIK-ot a weboldaladra.

A lényeg: te adod a kontextust, te hozod a döntéseket. Az AI a segítőtárs, nem a főnök.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/c4603c221_28-ai-feladat-asszisztens-munkafolyamat-fekvo.png',
          alt: 'Mit végezhet az AI és miben dönt az ember: feladat-asszisztens munkafolyamat ábra',
          revealDirection: 'left',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: '"Nem értek hozzá, biztos bonyolult" - ez tévedés',
        content: `Sokan azt gondolják, hogy az AI eszközök valami különleges technikai tudást igényelnek. Ez nem igaz.

A ChatGPT, a Canva AI funkciói, a Google AI eszközök mind úgy vannak tervezve, hogy átlagos emberek is használják - nem mérnökök. Ha le tudod gépelni a kérdéseidet magyarul, már tudod használni.

A belépési küszöb valójában semmi. A "tudom-e használni" kérdés nem technikai - hanem bizalomkérdés. És az ehhez szükséges bizalom 15 perces próbálkozás után meg is szokott jönni.`,
      },
      {
        heading: '"Az AI személytelen és hideg" - csak ha te is az vagy',
        content: `Az AI által generált tartalom valóban tud személytelen lenni - **ha te személytelenül használod**. Ha csak annyit írsz: "Írj egy posztot", természetesen semmitmondó eredményt kapsz.

De ha odaadod a kontextust, a hangodat, az értékeidet, a közönségedet - egészen más a végeredmény. Az AI az inputodra reagál. Ha te személyes vagy, az output is az lesz.

A legjobb AI-tartalmak nem úgy néznek ki, mint AI-tartalmak - mert a mögöttük álló ember időt szán a testre szabásra.`,
      },
      {
        heading: '3 dolog, amiben az AI segít - 3 dolog, amiben te döntesz',
        content: `**Az AI segít:**
- Gyorsabban ötletelni, vázlatot készíteni, elindulni egy üres lapról
- Megfogalmazni, strukturálni, formázni a szöveget
- Rendszerezni, összefoglalni, alternatívákat javasolni

**Te döntöd el:**
- Mi a mondandó, mi az érték, mi a hang
- Mi illik a márkádhoz, mi az, amit kiadsz a kezedből
- Mi a cél, kinek szól, mit akarsz elérni

Az AI nem helyettesít, hanem felpörget. Te vagy az irányító - ő a végrehajtó.`,
      },
      {
        heading: 'Adatbiztonság - amit érdemes tudni',
        content: `Ez egy valós szempont: amit ChatGPT-be beírsz, azt ne kezeld úgy, mint amit a saját naplódba írnál. Ne adj meg ügyféladatokat, személyes azonosítókat, banki adatokat, üzleti titkokat névvel-számokkal.

Dolgozz általánosan: "egy közepes méretű szépségszalon" helyett ne add meg a salon nevét és a tulaj adóazonosítóját. Ez az egyszerű óvatosság elegendő a mindennapi felhasználáshoz.`,
      },
      {
        heading: 'Nem késtél le - még pontosan jókor vagy',
        content: `Az AI eszközök ma már nem opcionálisak abban az értelemben, hogy akik nem használják, hátrányba kerülnek. De ez nem fenyegetés - hanem lehetőség. Pont úgy, mint amikor az internet megjelent: akik megtanulták, profitáltak belőle.

A félelem természetes. Ismeretlen dolgoktól mindenki tart. De az ismerős már nem félelmes. Adj magadnak esélyt - kísérletezz, próbálgasd, és nézd meg, mi segít.`,
      }
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5ddcff44c_ai-vs-emberek-mitol-felsz-es-miert-nem-kell-04-infografika-3-dolog-amiben-az-ai-segit-3-dolog-amibe.jpg',
      alt: 'Infografika: 3 dolog, amiben az AI segít — és 3 dolog, ami az ember felelőssége',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Menj a chat.openai.com oldalra és regisztrálj ingyenesen',
        'Írj be valamit, ami most bossantó a munkádban (pl. "írj egy rövid Facebook-posztot az új szolgáltatásomról")',
        'Nézd meg, mit kapsz. Módosíts, kérj alternatívákat, finomítsd',
        'Ne várj tökéleteset - az első 15 perc után már nem lesz ismeretlen',
      ],
    },
    cta: {
      text: 'Elindulnál az AI-val, de jó lenne, ha valaki emberi nyelven mutatná meg?',
      subtitle: 'Töltsd ki az AI automatizációs felmérőt, vagy nézd meg az AI Alapozó képzést.',
      buttons: [
        { link: '/ai-automatizacio-felmero', label: 'AI automatizációs felmérő' },
        { link: '/ai-alapozas', label: 'AI Alapozó képzés' },
      ]
    },
    relatedOfferings: [
      { title: 'AI Alapozó', link: '/tanfolyamok/ai-alapozo', type: 'course' },
      { title: 'AI Otthon', link: '/tanfolyamok/ai-otthon', type: 'course' },
      { title: 'AI a Munkában', link: '/tanfolyamok/ai-a-munkaban', type: 'course' },
      { title: 'AI Automatizációs felmérő', link: '/ai-automatizacio-felmero', type: 'survey' },
    ],
    fbPost: `Félsz egy kicsit az AI-tól?

Teljesen normális. Sokan érzik most azt, hogy hirtelen mindenki AI-zik, ők meg még azt sem tudják, mit kellene beírni az első mezőbe.

A jó hír: nem vagy lemaradva.

Az AI nem azért hasznos, mert helyetted lesz ember. Hanem azért, mert segíthet gyorsabban gondolkodni, írni, rendszerezni, ötletelni és elindulni.

A cikkben megmutatom, mitől félünk valójában, és miért nem kell bepánikolni.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/ai-vs-emberek-mitol-felsz-es-miert-nem-kell`,
    related: ['mi-az-a-chatgpt', '5-modja-ahogy-az-ai-megkonnyi', 'hogyan-automatizald-az-ugyfelkezelesed']
  },

  // ─── 2. GOOGLE WORKSPACE ──────────────────────────────────────
  {
    id: 'google-workspace-kezdoknek',
    slug: 'google-workspace-kezedoknek-minden-amit-tudnod-kell',
    category: 'Google tippek',
    title: 'Google Workspace kezdőknek - digitális iroda egyszerűen',
    excerpt: 'A Google Workspace nem céges luxus, hanem digitális rendrakás. Egy helyen: e-mail, naptár, dokumentumok, megbeszélések és fájlok - nem külön életet élnek.',
    readTime: '7 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/70ae83df9_google-workspace-kezedoknek-minden-amit-tudnoun-kell-01-borito.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/70ae83df9_google-workspace-kezedoknek-minden-amit-tudnoun-kell-01-borito.png',
      alt: 'Rendezett digitális iroda: laptop, telefon, naptár, dokumentumok és felhőtárhely vizuális elemei',
      aspectRatio: '16:9',
    },
    seoTitle: 'Google Workspace kezdőknek - digitális iroda egyszerűen | Digitális TudásTér',
    metaTitle: 'Google Workspace kezdőknek - digitális iroda egyszerűen',
    metaDesc: 'A Google Workspace és az ingyenes Google-fiók eszközei (Gmail, Drive, Docs, Sheets, Meet) hogyan segítenek egy kisvállalkozónak rendet tenni a mindennapokban?',
    metaDescription: 'A Google Workspace és az ingyenes Google-fiók eszközei (Gmail, Drive, Docs, Sheets, Meet) hogyan segítenek egy kisvállalkozónak rendet tenni a mindennapokban?',
    intro: 'Ha a fájljaid a Gmailben, a telefonodon, a laptopodon és egy "valahol biztos megvan" nevű misztikus dimenzióban élnek, akkor ez a cikk neked szól. A Google Workspace nem egy újabb bonyolult rendszer - hanem egy közös digitális iroda, ahol az e-mail, naptár, dokumentumok, megbeszélések és fájlok végre nem külön életet élnek.',
    empathyIntro: 'Sokan itt akadnak el: hallják, hogy "Google Workspace", és azt gondolják, ez valami céges, bonyolult dolog, ami nekik, kisvállalkozóként nem való. Pedig pont fordítva van. Ha van Gmail-fiókod, már rendelkezel a Workspace alapcsomagjával - csak épp nem használod a nagy részét. Nem veled van a baj, egyszerűen csak senki mutatta meg, mi mindent tud.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A Google Workspace lényege nem az, hogy több alkalmazásod legyen, hanem az, hogy kevesebb helyen kelljen keresgélned.',
      },
    ],
    sections: [
      {
        heading: 'Mi az a Google Workspace - és mi a különbség az ingyenes Google-fióktól?',
        content: `A Google által fejlesztett eszközök nagy része ingyenesen elérhető egy sima Google-fiókkal (Gmail-fiókkal). Ezek a következők:

- **Gmail** - e-mail, de okosabb, mint gondolnád
- **Google Drive** - felhőalapú tárhely (15 GB ingyenesen)
- **Google Docs** - Word-szerű szövegszerkesztő online
- **Google Sheets** - Excel-szerű táblázatkezelő online
- **Google Slides** - prezentációkészítő
- **Google Meet** - videókonferencia
- **Google Forms** - kérdőívek, megrendelőlapok
- **Google Calendar** - naptár és időpontfoglalás

Mindez ingyenesen elérhető egy Google-fiókkal. A Google Workspace ezek fizetős, vállalati verziója — saját domain névvel (pl. cegnev.hu) és nagyobb tárhellyel. Kezdőknek az ingyenes Google-fiók is kiváló.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/1e3e3eeeb_google-workspace-kezedoknek-minden-amit-tudnoun-kell-04-google-workspace-kezdo-terkep-mit-mire-hasznalj.jpg',
          alt: 'Gmail, Naptár, Drive, Meet, Docs és Sheets kapcsolata: kezdő térkép, hogy mit mire használj',
          revealDirection: 'left',
          overlayColor: 'gradient',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Google Drive: a digitális fiókos szekrény',
        content: `A Drive lényege: minden fájlod a felhőben van, bármely eszközről elérheted, és megoszthatod másokkal. Vége az "e-mailbe küldöm magamnak" vagy "elveszett a pendrive-on" korszakának.

**Miért hasznos egy vállalkozónak?**
- Az összes számlád, szerződésed, képed egy helyen és biztonságban
- Megoszthatod egy könyvelőddel, partnereddel - szerkesztési vagy csak olvasási joggal
- Nem foglal helyet a gépen
- Automatikusan mentve van - nincs "elfelejtettem menteni" probléma

Rendezd mappákba (Ügyfelek, Számlák 2026, Képek, Weboldal anyagok) és máris sokkal szervesebb lesz a digitális életed.`,
      },
      {
        heading: 'Google Docs és Sheets: irodai szoftver, amit nem kell megvenni',
        content: `A Microsoft Word és Excel drága. A Google Docs és Sheets ingyenes - és az alapfunkciókban gyakorlatilag ugyanannyit tud.

**Google Docs:** Ajánlatlevelet írsz? Blogcikket szerkesztesz? Szerződést készítesz? Ezt csináld Docsban. Automatikusan menti, megjeleníti a módosításokat, kommentálni lehet, és egyszerre többen szerkeszthetik.

**Google Sheets:** Vevőlistát vezetsz? Kiadásokat követsz? Árkalkulációt csinálsz? A Sheets tökéletes ezekre. Nincs szükség Excelre, ha nem akarsz pénzt fizetni érte.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/c5b65d5e6_google-workspace-kezedoknek-minden-amit-tudnoun-kell-03-kaoszbol-rendszer-elotte-utana-vizual-bal-oldalon-ka.jpg',
          alt: 'Rendezetlen és rendezett vállalkozói fájlkezelés összehasonlítása: bal oldalon káosz, jobb oldalon rend',
          revealDirection: 'right',
          overlayColor: 'purple',
          aspectRatio: '16:9',
        },
      },
      {
        heading: 'AI segítség a Workspace-ben - Gemini',
        content: `A Google Workspace-ben egyre több Gemini AI funkció segít. Ez nem különálló dolog - beépítve van az eszközökbe, amiket úgyis használsz.

**Gmail:** Segít megfogalmazni a válaszokat, összefoglalni a hosszú e-maileket, és prioritási sorrendbe állítani a beérkező leveleket.

**Drive:** AI-alapú keresés - nem csak fájlnév alapján találsz, hanem tartalom szerint is. Keresd meg azt a szerződést, amiben "fizetési határidő" szerepel, még ha nem is emlékszel a fájl nevére.

**Sheets:** Adatelemzés segítség, táblázatok generálása, képletek javaslása. Mondd el, mit szeretnél látni, és a Gemini segít felépíteni.

**Docs:** Szövegírás támogatás, összefoglalók készítése, vázlatok generálása.

**Meet:** Valós idejű feliratozás, megbeszélés összefoglaló.

**Google Vids:** Új, AI-alapú videókészítő eszköz a Workspace-ben - prezentációkból, szövegekből automatikusan videót készít.

Ezek nem elveszik a kontrollt, hanem gyorsabbá teszik a mindennapi munkát. Te mondod meg, mit akarsz - a Gemini segít eljutni oda.`,
      },
      {
        heading: 'Google Meet és Forms: egyszerű videó és űrlap',
        content: `**Google Meet:** A Google videóhívó alkalmazása, amit nem kell letölteni - a böngészőből is működik. Ingyenesen korlátlan 1:1 hívás, és 60 perces csoportos hívások is elérhetők. Küldj egy linket, a másik fél kattint - és már bent is van a hívásban.

**Google Forms:** Az egyik legelfelejtettebb Google-eszköz - pedig rengeteg vállalkozó tudná hasznosítani. Néhány perc alatt elkészítheted:
- Ügyfélelégedettségi felmérést
- Megrendelési / érdeklődési űrlapot
- Bejelentkezési lapot eseményre
- Anonim visszajelzési formot

A válaszok automatikusan gyűlnek egy Google Sheets táblázatba - semmi kézi adatbevitel.`,
      },
      {
        heading: 'Google Naptár: ne csússz el egyetlen időpontot sem',
        content: `A Google Calendar az egyik legjobb ingyenes naptárapp. Küldhetsz meghívókat, beállíthatsz emlékeztetőket, szinkronizálhatod a telefonodra, és akár nyilvánossá teheted a foglalási naptáradat (például konzultációkra).

Ha időpontfoglalást is szeretnél integrálni, a Calendly (ingyenes verzió) remekül összekapcsolható a Google Naptárral.`,
      }
    ],
    infographic: null,
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Ha még nem használsz Drive-ot, hozz létre 3 mappát: Ügyfelek, Számlák 2026, Weboldal anyagok',
        'Tölts fel egy fájlt a Drive-ba, és nyisd meg a telefonodon is',
        'Próbáld ki a Gemini AI funkciót a Gmailben vagy Docsban',
        'Hozz létre egy egyszerű űrlapot a Google Forms-ban',
      ],
    },
    cta: {
      text: 'Ha szeretnéd, hogy a Google eszközök ne külön-külön bosszantsanak, hanem együtt dolgozzanak neked,',
      subtitle: 'Nézd meg a Google képzéseinket.',
      buttons: [
        { link: '/google-alapok', label: 'Google Alapok képzés' },
        { link: '/tanfolyamok/google-all-in', label: 'Google All-in' },
        { link: '/tanfolyamok/google-meet-naptar-fordito', label: 'Meet, Naptár, Fordító' },
      ]
    },
    relatedOfferings: [
      { title: 'Google Alapok', link: '/google-alapok', type: 'course' },
      { title: 'Google All-in', link: '/tanfolyamok/google-all-in', type: 'course' },
      { title: 'Vállalkozói Digitális Alapok', link: '/vallalkozoi-digitalis-alapok', type: 'course' },
    ],
    fbPost: `Ha a fájljaid a Gmailben, a telefonodon, a laptopodon és egy "valahol biztos megvan" nevű misztikus dimenzióban élnek, akkor ez a cikk neked szól.

A Google Workspace nem csak cégeknek való nagy rendszer. Kezdő vállalkozóknak is hatalmas segítség lehet, mert egy helyre rendezi az e-mailt, naptárat, fájlokat, dokumentumokat és megbeszéléseket.

És ma már AI funkciók is segítenek benne, hogy ne mindent neked kelljen kézzel kibogarászni.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/google-workspace-kezedoknek-minden-amit-tudnod-kell`,
    related: ['hogyan-talaljanak-rad-google-ban', 'google-drive-docs-sheets', 'digitalis-alapok-v\u00e1llalkozoknak']
  },

  // ─── 3. GOOGLE DRIVE, DOCS, SHEETS ────────────────────────────
  {
    id: 'google-drive-docs-sheets',
    slug: 'google-drive-docs-sheets-digitalis-iroda-a-zsebedben',
    category: 'Google tippek',
    title: 'Google Drive, Docs, Sheets - digitális iroda a zsebedben',
    excerpt: '"Hol van az a fájl?" "Ki írta át a táblázatot?" A Drive, Docs és Sheets nem bonyolult rendszer, hanem egy biztonságos, közös munkatér.',
    readTime: '6 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5ab88f055_30-google-eszkozok-vallalkozoknak-fekvo.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5ab88f055_30-google-eszkozok-vallalkozoknak-fekvo.png',
      alt: 'Kisvállalkozó rendezett digitális munkaterülete: laptop, Drive mappák, dokumentumok és naptár áttekinthetően, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'Google Drive, Docs és Sheets kezdőknek - digitális iroda a zsebedben | Digitális TudásTér',
    metaTitle: 'Google Drive, Docs és Sheets kezdőknek - digitális iroda a zsebedben',
    metaDesc: 'Google Drive, Docs és Sheets: hogyan rendezd a fájljaidat, szerkeszthetsz közösen és vezethetsz táblázatokat ingyen — érthetően kisvállalkozóknak.',
    metaDescription: 'Google Drive, Docs és Sheets: hogyan rendezd a fájljaidat, szerkeszthetsz közösen és vezethetsz táblázatokat ingyen — érthetően kisvállalkozóknak.',
    intro: '"Hol van az a fájl?" "Ki írta át a táblázatot?" "Miért nincs nálam a dokumentum?" "Telefonról is meg tudom nyitni?" Ha ezek a kérdések ismerősek, jó helyen jársz. A Drive, Docs és Sheets nem bonyolult rendszer, hanem egy biztonságos, közös munkatér - ami a zsebedben van.',
    empathyIntro: 'Sokan pont itt akadnak el: tudják, hogy kellene valami rendszert csinálni a fájljaik körül, de mindig valami más fontosabb. Aztán egy nap nem találják azt a szerződést. Vagy a könyvelő kéri a számlákat, és nem tudják, melyik verzió a legfrissebb. Nem veled van a baj - csak még senki mutatta meg, milyen egyszerű lehet ez.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A digitális rend nem ott kezdődik, hogy mindent mappákba temetsz, hanem ott, hogy 10 másodperc alatt megtalálod, amit keresel.',
      },
    ],
    sections: [
      {
        heading: 'Google Drive: a felhőből sosem esik ki semmi',
        content: `A Drive az alapja mindennek. Gondolj rá úgy, mint a számítógéped "Dokumentumok" mappájára - csak a felhőben van, és mindenről automatikusan biztonsági másolat készül.

**Az ingyenes csomag 15 GB tárhelyet tartalmaz** - ez elég az átlagos kisvállalkozónak fájlok, dokumentumok, képek tárolására.

**Legjobb praktikák:**
- Hozz létre egységes mappastruktúrát (pl. Évenként > Ügyfelek > Projekt neve)
- Minden ügyfelnek legyen saját megosztott mappája
- A régi fájlokat ne töröld, csak archiválj - szükség lehet rájuk
- Töltsd fel a mobilappon is - így minden fotó automatikusan mentve van`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/71f9f9bd0_31-digitalis-iroda-csapateszkozok-fekvo.png',
          alt: 'Áttekinthető magyar mappastruktúra: Ügyfelek, Számlák, Szerződések, Képek mappák rendezetten',
          revealDirection: 'left',
          overlayColor: 'gradient',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Google Docs: Word helyett, ingyen',
        content: `A Google Docs szövegszerkesztő, ami a böngészőben fut - nem kell telepíteni, és automatikusan menti a munkádat. Amit benne írsz, azonnal a Drive-on van.

**Mire tökéletes?**
- Ajánlatlevelek, szerződések, ÁSZF
- Blogcikkek, weboldalszövegek
- Meetingfeljegyzések, protokollok
- Ügyfélkommunikáció tervezete

**Különleges funkció: kommentálás és megosztás.** Küldd el a linket a könyvelődnek, partnernek, ügyfélnek - ők kommentálhatnak, szerkeszthetnek, te pedig látod, ki mit módosított. Nincs több "V3_FINAL_VÉGLEGES_TENYLEG.docx" verziókavalkád.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/26998f87e_generated_image.png',
          alt: 'Két személy közösen szerkeszt egy Google Docs dokumentumot, kommentek és javaslatok láthatók a képernyőn',
          revealDirection: 'right',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Google Sheets: Excel helyett, ingyen',
        content: `A Sheets Excel-kompatibilis táblázatkezelő - a legtöbb funkció megegyezik, és .xlsx fájlokat is megnyit.

**Tipikus kisvállalkozói felhasználások:**
- Vevőlista és kapcsolatkezelés (ha még nincs CRM-ed)
- Havi bevétel-kiadás nyomonkövetés
- Árajánlat kalkulátor
- Készletkövetés
- Projektütemterv

**Tipp:** Ha ismersz alap Excel-képleteket (SZUM, ÁTLAG, HA, KERESÉS), azok mind működnek Sheetsben is. Ha nem ismersz, kérd meg a ChatGPT-t, hogy írjon neked egy képletet - és magyarázza el, mit csinál.`,
      },
      {
        heading: 'AI segítség a Drive-ban és Sheetsben - Gemini',
        content: `A Drive és a Sheets területén egyre több Gemini-alapú funkció segít keresni, rendszerezni, összefoglalni, táblázatokat készíteni és adatokat értelmezni.

**Drive-ban:** Nem csak fájlnév alapján kereshetsz - a Gemini a fájl tartalmában is keres. "Mutasd meg a szerződéseket, amikben fizetési határidő szerepel" - és megkapod az eredményt.

**Sheetsben:** A Gemini segít képleteket írni, adatokat elemezni, táblázatokat generálni. Mondd el, mit szeretnél látni - "mutasd meg a legnagyobb kiadásokat ebben a hónapban" - és segít felépíteni a nézetet.

Ezek a funkciók nem helyettesítenek, hanem gyorsítanak. Te mondod meg, mit akarsz - a Gemini elvégzi a nehéz részt.`,
      },
      {
        heading: 'Együttműködés: a Google-rendszer igazi ereje',
        content: `A Google Workspace valódi értéke akkor mutatkozik meg, amikor másokkal dolgozol. Akár egy könyvelővel, akár egy asszisztenssel, akár ügyfelekkel - a megosztás és az egyidejű szerkesztés lehetővé teszi, hogy ne kelljen fájlokat küldözgetni.

**Hogyan oszd meg:**
1. Kattints a "Megosztás" gombra a jobb felső sarokban
2. Add meg az e-mail címet, vagy generálj megosztható linket
3. Válaszd ki a jogosultságot: szerkesztés, kommentálás, vagy csak megtekintés
4. Kész

Semmi e-mail-melléklet, semmi "melyik a legújabb verzió?" - csak egy link, és mindenki ugyanazt a dokumentumot látja.`,
      },
      {
        heading: 'Google Meet és Calendar: az irodád naptára és tárgyalója',
        content: `**Google Meet:** Egy kattintással indíthatsz videóhívást, linket küldhetsz az ügyfélnek, és nincs szükség semmilyen letöltésre. A Calendar-eseményhez automatikusan Meet-linket is generálhatsz.

**Google Calendar:** Szinkronizál a telefonnal, Workspace-eseményeket közvetlenül naptárba tesz, és meghívókat küldhetsz. Ha konzultációkat végzel, érdemes egy publikus naptárat is létrehozni, ahol az ügyfelek maguk foglalhatnak időpontot.`,
      }
    ],
    infographic: null,
    htmlInfographic: 'drive-docs-sheets',
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Hozz létre 3 mappát a Drive-ban: Ügyfelek, Számlák 2026, Weboldal anyagok',
        'Tölts fel egy fájlt a Drive-ba telefonról, és nyisd meg a laptopodon is',
        'Írj egy egyszerű dokumentumot a Google Docsban - figyeld, ahogy automatikusan ment',
        'Próbáld ki a Gemini keresést a Drive-ban',
      ],
    },
    cta: {
      text: 'Ha szeretnél rendet tenni a fájlok, dokumentumok és táblázatok között,',
      subtitle: 'A Google képzéseink segítenek biztos alapokra állni.',
      buttons: [
        { link: '/tanfolyamok/google-drive', label: 'Google Drive képzés' },
        { link: '/tanfolyamok/google-all-in', label: 'Google All-in' },
      ]
    },
    relatedOfferings: [
      { title: 'Google Drive képzés', link: '/tanfolyamok/google-drive', type: 'course' },
      { title: 'Google All-in', link: '/tanfolyamok/google-all-in', type: 'course' },
      { title: 'Vállalkozói Digitális Alapok', link: '/vallalkozoi-digitalis-alapok', type: 'course' },
    ],
    fbPost: `"Hol van az a fájl?"
"Ki írta át a táblázatot?"
"Miért nem nyílik meg a dokumentum a telefonomon?"

Ismerős? Akkor üdv a digitális vállalkozói mindennapokban.

A Google Drive, Docs és Sheets pont abban segít, hogy ne fájlkereséssel teljen a fél napod, hanem tényleg dolgozni tudj. Ráadásul telefonról is elérhető, megosztható, szerkeszthető.

A cikkben egyszerűen megmutatom, mire való ez a három eszköz, és hogyan lehet belőle digitális iroda a zsebedben.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/google-drive-docs-sheets-digitalis-iroda-a-zsebedben`,
    related: ['google-workspace-kezdoknek', 'hogyan-talaljanak-rad-google-ban', 'digitalis-alapok-v\u00e1llalkozoknak']
  },

  // ─── 4. WEBSHOP INDÍTÁS ───────────────────────────────────────
  {
    id: 'webshop-inditas-lepesrol-lepesre',
    slug: 'webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen',
    category: 'Weboldal és webshop',
    title: 'Webshop indítás lépésről lépésre - mire figyelj az elején?',
    excerpt: 'A webshop nem attól működik, hogy van benne termék és kosár, hanem attól, hogy a vevő bizalommal végig tud menni az úton.',
    readTime: '8 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/66d6be1db_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-01-borito.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/66d6be1db_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-01-borito.png',
      alt: 'Valósághű webshop vásárlói út: termékböngészés, kosár, fizetés, visszaigazolás, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'Webshop indítás lépésről lépésre - mire figyelj kezdőként? | Digitális TudásTér',
    metaTitle: 'Webshop indítás lépésről lépésre - mire figyelj kezdőként?',
    metaDesc: 'Webshop indítás lépésről lépésre: vevői út, gyakori kezdői hibák, platformválasztás és 7 alaplépés — érthetően kisvállalkozóknak.',
    metaDescription: 'Webshop indítás lépésről lépésre: vevői út, gyakori kezdői hibák, platformválasztás és 7 alaplépés — érthetően kisvállalkozóknak.',
    intro: 'Sokan azt hiszik, a webshop indítás ott kezdődik, hogy "feltöltöm a termékeket". Pedig a vevő fejében sokkal előbb kezdődik: érti-e, mit kínálsz, bízik-e benned, tudja-e, mi történik vásárlás után? A webshop nem attól működik, hogy van benne termék és kosár, hanem attól, hogy a vevő bizalommal végig tud menni az úton.',
    empathyIntro: 'Ha úgy érzed, hogy a webshop indítás egy szakadék a technikai, jogi és marketing részek között, nem vagy egyedül. Sokan pont itt akadnak el: van egy jó termékük, de nem tudják, milyen sorrendben építsenek. Nem kell mindent elsőre tökéletesen tudni. Elég jó sorrendben építkezni: termék, célcsoport, ajánlat, bizalom, fizetés, szállítás, jogi alapok, mérés.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'Egy webshopban nem a "Kosárba teszem" gomb az első nagy döntés. A vevő már akkor dönt, amikor meglátja, hogy érti-e, bízhat-e benned, és tudja-e, mi lesz a következő lépés.',
      },
    ],
    sections: [
      {
        heading: 'A vevő útja - nem a kosárnál kezdődik',
        content: `A vevő nem a "Kosárba teszem" gombnál dönt. Már akkor, amikor meglátja az oldalt: érti-e, mit kínálsz, bízhat-e benned, tudja-e, mi lesz a következő lépés.

**A vevői út állomásai:**
1. Érkezés - honnan jön, mit lát először
2. Megértés - 2 másodperc alatt tudja-e, mit árulsz
3. Bizalom - tűnik-e megbízhatónak az oldal
4. Termék - megtalálja-e, amit keres
5. Kosár - egyszerű-e a kosárba tétel
6. Fizetés - zökkenőmentes-e a checkout
7. Visszaigazolás - tudja-e, hogy rendben ment`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/99329b3a5_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-02-vevoi-ut-terkep-erkezes-bizalom-termek-kosar-fizetes.jpg',
          alt: 'Vevői út térképe: érkezés, bizalom, termék, kosár, fizetés, visszaigazolás',
          revealDirection: 'left',
          overlayColor: 'gradient',
          aspectRatio: '16:9',
        },
      },
      {
        heading: 'Kezdő webshopos hibák - amiket könnyű elkerülni',
        content: `**Túl sok választás:** Ha 500 termék közül kell választani, a vevő megbénul. Kezdd szűken, a legjobb termékekkel.

**Kevés bizalom:** Nincsenek vélemények, nincs visszaküldési tájékoztató, nincs elérhetőség. A vevő nem vásárol, ha nem bíz.

**Nem egyértelmű szállítás:** Ha a vevő csak a kosárnál tudja meg, mennyibe kerül a szállítás és mennyi idő alatt jön, hátralép.

**Hiányzó jogi elemek:** Adatkezelési tájékoztató, ÁSZF, vásárlási feltételek - nem opcionálisak, törvényi kötelezettségek.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/7296574de_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-03-kezdo-webshopos-hibak-ikonokkal-tul-sok-valasztas-ke.jpg',
          alt: 'Leggyakoribb induló webshophibák: túl sok választás, kevés bizalom, nem egyértelmű szállítás, hiányzó jogi elemek',
          revealDirection: 'right',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'A jó sorrend: 7 alaplépés',
        content: `**1. Termék** - Mit árulsz, kinek, miért pont tőled?

**2. Célcsoport** - Kinek szól? Ne mindenkinek. Minél pontosabb, annál jobb.

**3. Ajánlat** - Mi az ajánlatod? Nem csak árról beszélünk, hanem értékről.

**4. Bizalom** - Vélemények, elérhetőség, visszaküldési feltételek, gyakori kérdések.

**5. Fizetés** - Egyszerű, gyors, biztonságos. Stripe, SimplePay, Barion - válaszd, ami a legkényelmesebb.

**6. Szállítás** - Átlátható költség és idő. Ne rejtsd el a kosárig.

**7. Jogi alapok** - Adatkezelési tájékoztató, ÁSZF, vásárlási feltételek.

**8. Mérés** - Google Analytics, Search Console. Tudni kell, honnan jönnek a vevők, mit csinálnak az oldalon.`,
      },
      {
        heading: 'Milyen webshopmotort válassz?',
        content: `Nem kell mindent nulláról építeni. Vannak jól működő magyar webshopmotorok:

**UNAS:** Teljes szolgáltatás, kezdőbarát, minden benne van, de kevésbé testreszabható.

**Shoprenter:** Sok funkció, rugalmasabb, de tanulási görbével.

**WordPress + WooCommerce:** Teljes szabadság, de több technikai tudás kell.

**Shopify:** Nemzetközi, könnyű indulni, de a folyószámlák forintban drágák lehetnek.

A lényeg: ne a motort válaszd először. Előbb tudd meg, mit akarsz árulni, kinek, és hogyan - utána a motort sokkal könnyebb kiválasztani.`,
      },
      {
        heading: 'Nem kell mindent elsőre tökéletesen tudni',
        content: `Sokan azért halogatják a webshop indulást, mert "még nem tudnak mindent". De a webshop nem egy vizsga, ahol mindenre kell válaszolni. Egy folyamat, amit lépésről lépésre építesz.

Elég, ha az elején:
- Van egy jó termék
- Egy egyértelmű ajánlat
- Egy működő fizetés
- Az alapvető jogi oldalak

A többi jön közben. A webshop él - mérd, tanulj belőle, javíts.`,
      }
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/936b81fd9_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-04-webshop-inditas-7-alaplepesben.jpg',
      alt: 'Webshop indítás 7 alaplépésben: termék, célcsoport, ajánlat, bizalom, fizetés, szállítás, jogi alapok',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Írd le egy mondatban: mit árulsz, kinek, miért pont tőled?',
        'Nézd meg 3 versenytárs webshopját - mi jó és mi hiányzik náluk?',
        'Ellenőrizd, hogy a weboldaladon ott van-e: elérhetőség, visszaküldési tájékoztató, adatkezelés',
        'Mérd fel: a vevő 2 másodperc alatt érti-e, mit árulsz?',
      ],
    },
    cta: {
      text: 'Ha nem csak szép webshopot szeretnél, hanem működőt is,',
      subtitle: 'Töltsd ki a webshop felmérőt, és kérj személyre szabott javaslatot.',
      buttons: [
        { link: '/webshop-kerdoiv', label: 'Webshop felmérő' },
        { link: '/webshop-kihivas', label: 'Webshop Kihívás' },
      ]
    },
    relatedOfferings: [
      { title: 'Webshop Kihívás', link: '/webshop-kihivas', type: 'course' },
      { title: 'Webshop felmérő', link: '/webshop-kerdoiv', type: 'survey' },
      { title: 'Webshop látványterv', link: '/webshop-latvanyterves-arajanlat', type: 'service' },
      { title: 'UNAS alap képzés', link: '/tanfolyamok/unas-admin-alap', type: 'course' },
    ],
    fbPost: `Sokan azt hiszik, a webshop indítás ott kezdődik, hogy "feltöltöm a termékeket".

Pedig a vevő fejében sokkal előbb kezdődik: érti-e, mit kínálsz, bízik-e benned, tudja-e, mi történik vásárlás után?

Egy webshop nem csak szép termékkártyákból áll. Kell hozzá rendszer, bizalom, fizetés, szállítás, jogi alapok és egy jól végiggondolt vevői út.

A cikkben lépésről lépésre megmutatom, mire figyelj az elején.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen`,
    related: ['weboldal-vagy-webshop', 'miert-nem-eleg-a-facebook', 'a-10-legjobb-ingyenes-digitalis-eszkoz']
  },

  // ─── 5. CANVA KEZDŐKNEK ───────────────────────────────────────
  {
    id: 'canva-kezdoknek',
    slug: 'canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt',
    category: 'Canva tippek',
    title: 'Canva kezdőknek - hogyan készíts profi grafikát 30 perc alatt?',
    excerpt: 'Nem kell grafikusnak lenned ahhoz, hogy vállalható, egységes, márkához illő anyagokat készíts - ha nem nulláról találgatsz.',
    readTime: '6 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/39b83b3e1_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-01-borito.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/39b83b3e1_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-01-borito.png',
      alt: 'Canva használata egy valós kisvállalkozói grafika elkészítéséhez laptop képernyőn, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'Canva kezdőknek - profi grafika 30 perc alatt | Digitális TudásTér',
    metaTitle: 'Canva kezdőknek - profi grafika 30 perc alatt',
    metaDesc: 'Canva kezdőknek: hogyan készíts profi grafikát 30 perc alatt — sablonválasztás, márkaszínek, vizuális hierarchia és AI-eszközök érthetően.',
    metaDescription: 'Canva kezdőknek: hogyan készíts profi grafikát 30 perc alatt — sablonválasztás, márkaszínek, vizuális hierarchia és AI-eszközök érthetően.',
    intro: 'Nem kell grafikusnak lenned ahhoz, hogy szebb posztokat, hirdetéseket vagy ajánlatokat készíts. De az sem igaz, hogy "csak dobj rá három effektet, aztán jó lesz". A Canva akkor működik igazán jól, ha tudod, mitől lesz egy grafika átlátható, olvasható és márkához illő.',
    empathyIntro: 'Sokan pont itt akadnak el: megnyitják a Canvas, meglátnak ezer sablont, és nem tudják, melyiket válasszák. Vagy kiválasztanak egyet, de a végeredmény valahogy mégsem olyan, mint a profiké. Nem veled van a baj - a Canva egy eszköz, és mint minden eszközt, ezt is meg kell tanulni használni. Nem a tehetség hiányzik, hanem a módszer.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A profi grafika nem attól profi, hogy tele van effektekkel, hanem attól, hogy az ember 2 másodperc alatt érti, mit akar mondani.',
      },
    ],
    sections: [
      {
        heading: 'Canva AI-eszközök - a kreativitás nem elvész, csak gyorsabb',
        content: `A Canva AI funkciói nem elveszik a kreativitásodat, hanem gyorsabb kiindulópontot adnak:

**Magic Design:** Feltöltesz egy képet vagy írsz egy szöveget, és a Canva generál neked sablonokat. Nem kell nulláról indulni - választasz, és finítod.

**Magic Write:** Mint egy beépített ChatGPT. Ír egy posztszöveget, címsort, leírást. Te adod a kontextust, ő megfogalmazza.

**AI Design:** Szövegből vizuális elemeket generál. "Egy modern szépségszalon logó lila-narancs színekkel" - és kapsz opciókat.

**Szerkeszthető réteges kimenetek:** Az AI által generált grafikákat rétegenként tudod szerkeszteni, nem egy összeolvasztott képet kapsz.

**Brand Intelligence:** Beállítod a márkaszíneidet, betűtípusaidat, logódat - és a Canva ezeket használja az AI javaslatokban is.

**Canva Code 2.0:** Közvetlenül HTML/CSS kódot is exportálhatsz a grafikákból, amit weboldalba építhetsz.

Ezek nem helyettesítenek, hanem gyorsítanak. Te irányítasz - az AI segít eljutni oda.`,
        image: null,
      },
      {
        heading: 'Rossz poszt vs jó poszt - mi a különbség?',
        content: `**Rossz poszt:** Túl sok szöveg, kis betűk, nincs fókusz, 5 különböző szín, 3 különböző betűtípus, az üzenet nem egyértelmű.

**Jó poszt:** Egyértelmű fókusz, 2-3 szín, 1-2 betűtípus, olvasható szöveg, világos üzenet, CTA (mit lépjek?).

A különbség nem a tehetségben van, hanem abban, hogy a jó poszt tervezett. Tudod, mit akarsz mondani, kinek, és hogyan.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/3fb6ef25f_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-02-rossz-poszt-vs-jo-poszt-elotte-utana-olvashatosagi-p.jpg',
          alt: 'Rossz és jó vizuális hierarchia összehasonlítása: bal oldalon zsúfolt, olvashatatlan poszt, jobb oldalon tiszta, áttekinthető elrendezés',
          revealDirection: 'left',
          overlayColor: 'purple',
          aspectRatio: '16:9',
        },
      },
      {
        heading: 'Arculati mini készlet - mit állíts be?',
        content: `Mielőtt posztot készítesz, állítsd be a Canvában a márkaeszközeidet:

**Színek:** 2-3 fő szín, amit mindig használsz. Pl. a Digitális TudásTér: lila (#7C3AED), narancs (#F97316), sötétlila (#3B1E54).

**Betűk:** 1-2 betűtípus. Egy a címsorokhoz (pl. Inter Bold), egy a szöveghez (pl. Inter Regular).

**Logó:** Töltsd fel, és mindig használd konzisztens méretben és helyen.

**CTA:** Legyen egy egységes stílusod a "Tudj meg többet" gombokra, nyilakra, ikonokra.

Ha ez megvan, minden posztod automatikusan egységes lesz - anélkül, hogy minden alkalommal újra kellene gondolnod.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/112da4cc2_generated_image.png',
          alt: 'Márkaszín, betűtípus, logó és CTA gomb egységes mini arculati rendszerben elrendezve',
          revealDirection: 'right',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Vizuális hierarchia - mi hol legyen?',
        content: `A jó grafikában van egy sorrend, ahogy a szem végigmegy rajta:

1. **Főkép / vizuális hook** - ami megállítja a görgetést
2. **Főüzenet** - 2-3 szó, ami elmondja, miről szól
3. **Részletek** - rövid szöveg, ami kiegészíti
4. **CTA** - mit lépjek? ("Kattints", "Tudj meg többet", "Jelentkezem")

Ha ezek sorrendje jó, az ember 2 másodperc alatt érti, mit akarsz mondani. Ha nincs sorrend, az ember továbbgörget.`,
      },
      {
        heading: '5 lépésben profi grafika',
        content: `**1. Tudd, mit mondasz** - Mielőtt megnyitod a Canvas, írd le egy mondatban: mit akarsz kommunikálni, kinek.

**2. Válassz sablont** - Ne nulláról indulj. Keress egy sablont, ami közel áll ahhoz, amit szeretnél.

**3. Cseréld le a márkaszíneket** - Használd a saját színeidet, ne a sablon színeit.

**4. Egyszerűsíts** - Kevesebb szöveg, kevesebb elem, nagyobb betűk. Ha kételkedsz, töröld ki.

**5. Ellenőrizd mobilon** - A legtöbben telefonról látják a posztjaidat. Kicsin nézd meg: olvasható-e?`,
      }
    ],
    infographic: null,
    htmlInfographic: 'canva-5-steps',
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Állítsd be a Canvában a márkaeszközeidet: színek, betűk, logó',
        'Keress egy sablont a Facebook posztok között, és cseréld le a színeidet',
        'Írj egy posztot a Magic Write-tal: "írj egy Facebook posztot a [szolgáltatásomról]"',
        'Ellenőrizd a végeredményt mobilon: olvasható 2 másodperc alatt?',
      ],
    },
    cta: {
      text: 'Ha szeretnél végre olyan grafikákat készíteni, amelyek nem csak szépek, hanem érthetők is,',
      subtitle: 'Nézd meg a Canva képzéseinket.',
      buttons: [
        { link: '/tanfolyamok/canva-alapok', label: 'Canva Alapok' },
        { link: '/tanfolyamok/canva-halado', label: 'Canva Haladó' },
        { link: '/tanfolyamok/canva-pro', label: 'Canva Pro' },
      ]
    },
    relatedOfferings: [
      { title: 'Canva Alapok', link: '/tanfolyamok/canva-alapok', type: 'course' },
      { title: 'Canva Haladó', link: '/tanfolyamok/canva-halado', type: 'course' },
      { title: 'Canva Pro', link: '/tanfolyamok/canva-pro', type: 'course' },
    ],
    fbPost: `Nem kell grafikusnak lenned ahhoz, hogy szebb posztokat, hirdetéseket vagy ajánlatokat készíts.

De az sem igaz, hogy "csak dobj rá három effektet, aztán jó lesz".

A Canva akkor működik igazán jól, ha tudod, mitől lesz egy grafika átlátható, olvasható és márkához illő. A jó grafika nem kiabál. Inkább szépen odasétál, és azt mondja: "figyelj, ezt érdemes megnézned".

A cikkben megmutatom, hogyan indulj el Canvában kezdőként.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt`,
    related: ['canva-pro-vs-free', '7-canva-tipp', 'digitalis-alapok-v\u00e1llalkozoknak']
  },

  // ─── 6. MIÉRT NEM ELÉG A FACEBOOK ─────────────────────────────
  {
    id: 'miert-nem-eleg-a-facebook',
    slug: 'miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga',
    category: 'Weboldal és webshop',
    title: 'Miért nem elég a Facebook oldal? - A saját weboldal fontossága',
    excerpt: 'A Facebook oldal jó jelenlét, de nem saját digitális otthon. A saját weboldal nem csak presztízs, hanem bizalom, kereshetőség, mérhetőség és kontroll.',
    readTime: '7 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/ec583a50d_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-01-borito.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/ec583a50d_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-01-borito.png',
      alt: 'Közösségi profil és saját weboldal közötti különbség, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'Miért nem elég a Facebook oldal? - saját weboldal kisvállalkozóknak | Digitális TudásTér',
    metaTitle: 'Miért nem elég a Facebook oldal? - saját weboldal kisvállalkozóknak',
    metaDesc: 'A Facebook oldal nem helyettesíti a saját weboldalt: kereshetőség, bizalom, kontroll, mérhetőség és értékesítés — 5 ok, amiért kell saját oldal.',
    metaDescription: 'A Facebook oldal nem helyettesíti a saját weboldalt: kereshetőség, bizalom, kontroll, mérhetőség és értékesítés — 5 ok, amiért kell saját oldal.',
    intro: 'A Facebook oldal hasznos. De nem ugyanaz, mint egy saját weboldal. A Facebook olyan, mint egy forgalmas piac - jó ott jelen lenni, de nem te szabod a szabályokat. A saját weboldal viszont a te digitális otthonod: ott mutatod be magad, a szolgáltatásaidat, a referenciáidat, és ott tudsz igazán bizalmat építeni.',
    empathyIntro: 'Sokan mondják: "Van már Facebook oldalam, az elég is." Teljesen érthető - a Facebook ingyenes, könnyű használni, és ott már amúgy is vannak követők. De ha minden csak egy platformon van, a vállalkozás túl sokat bíz más rendszerére. A saját weboldal olyan, mint az üzlet kirakata, recepciója és értékesítési asszisztense egyben.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A Facebook oldal olyan, mint egy bérelt pult a piacon. Hasznos, forgalmas, de a saját weboldal az a hely, ahol te mondod meg, mi hova kerüljön.',
      },
    ],
    sections: [
      {
        heading: 'Bérelt figyelem vs saját digitális otthon',
        content: `A Facebookon bérelt figyelemet veszel - az algoritmus dönti el, ki látja a posztjaidat. Ha a Facebook csökkenti a Reach-et (és ezt rendszeresen teszi), a követőid fele sem látja, amit posztolsz.

A saját weboldalon te kontrollálsz mindent: ki látja, mikor, milyen sorrendben, milyen üzenettel. Senki nem szól bele.

**A Facebook:**
- Jó a kapcsolattartásra, gyors posztolásra
- De az algoritmus szabályoz, nem te
- Bármikor változtathatják a szabályokat
- Nem mérheted pontosan, ki honnan jön

**A saját weboldal:**
- Te döntöd el, mi van rajta
- Google-ben kereshető
- Pontosan mérheted a forgalmat
- Bizalmat épít - komoly vállalkozást sugall`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/11cacd43b_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-02-berelt-figyelem-vs-sajat-digitalis-otthon-metaforiku.png',
          alt: 'Bérelt felület és saját digitális otthon metaforája: a Facebook mint bérelt pult, a weboldal mint saját üzlet',
          revealDirection: 'left',
          overlayColor: 'gradient',
          aspectRatio: '16:9',
        },
      },
      {
        heading: '5 ok, amiért kell saját weboldal',
        content: `**1. Kereshetőség:** Az emberek a Google-ben keresnek szolgáltatásokat, nem a Facebookon. Ha nincs weboldalad, nem találnak meg.

**2. Bizalom:** Egy saját weboldal komolyságot sugall. A Facebook oldal önmagában nem elég - a vevők akarják látni, hogy "ott vagy" digitálisan is.

**3. Kontroll:** A saját weboldalon te döntöd el, mi jelenik meg, milyen sorrendben, milyen üzenettel. A Facebookon az algoritmus dönt.

**4. Mérhetőség:** A Google Analytics pontosan megmutatja, honnan jönnek a látogatók, mit csinálnak az oldalon, melyik oldalak népszerűek. A Facebook statisztikái korlátozottak.

**5. Értékesítés:** A saját weboldalon közvetlenül értékesíthetsz - nem kell egy másik platformra küldeni a vevőt.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/7170c19e7_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-03-5-ok-amiert-kell-sajat-weboldal-ikonok.jpg',
          alt: 'Kereshetőség, mérhetőség, bizalom, kontroll és értékesítés — a saját weboldal előnyei ikonokkal',
          revealDirection: 'right',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Mit mutasson a weboldalad?',
        content: `Egy jó kisvállalkozói weboldal nem bonyolult. Ezeket az oldalakat kell tartalmaznia:

**Bemutatkozás:** Ki vagy, mit csinálsz, miért pont te? 3-4 mondat, ami egyértelmű.

**Szolgáltatások/Ajánlatok:** Mit kínálsz, milyen áron, kinek? Ne rejtsd el - az emberek akarják tudni.

**Referenciák / Esettanulmányok:** Miben segítettél már másoknak? Ez építi a bizalmat.

**Ajánlatkérés / Kapcsolat:** Hogyan tudnak kapcsolatba lépni veled? Űrlap, e-mail, telefon - minél egyszerűbb, annál jobb.

**GYIK:** A gyakori kérdések - amiket mindig megkérdeznek. Spórolj időt mindenkinek.

**Blog / Tudástár:** Hasznos tartalom, ami mutatja a szakértelmedet és segít a Google-ben megtalálni.`,
      },
      {
        heading: 'Nem kell azonnal tökéletes',
        content: `Sokan azért halogatják a weboldalt, mert "még nincs kész a tartalom" vagy "még nem tudják, hogyan nézzen ki". De a weboldal nem egy vizsga, hanem egy folyamat.

Elég, ha az elején:
- Van egy egyértelmű főoldal
- Egy bemutatkozó oldal
- Egy szolgáltatások/ajánlatok oldal
- Egy kapcsolat/ajánlatkérés oldal

A többi jön közben. A fontos az, hogy legyen egy saját digitális otthonod - amit a Google megtalál, amit te kontrollálsz, ami bizalmat épít.`,
      }
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/4137fb685_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-04-5-ok-amiert-kell-sajat-weboldal.jpg',
      alt: '5 ok, amiért szükség van saját weboldalra: kereshetőség, bizalom, kontroll, mérhetőség, értékesítés',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Írd le egy mondatban: mit csinálsz, kinek, miért pont te?',
        'Nézd meg 3 versenytárs weboldalát - mi jó és mi hiányzik náluk?',
        'Írd össze a 3 legfontosabb szolgáltatásodat/ajánlatodat',
        'Gondold át: ha valaki beírja a Google-be a szakterületedet, te megjelennek?',
      ],
    },
    cta: {
      text: 'Ha szeretnél saját digitális otthont, nem csak közösségi jelenlétet,',
      subtitle: 'Töltsd ki a weboldal felmérőt, és kérj személyre szabott javaslatot.',
      buttons: [
        { link: '/latvanyterves-arajanlat', label: 'Weboldal felmérő' },
        { link: '/weboldal-kihivas', label: 'Weboldal Kihívás' },
        { link: '/ai-weboldal-latvanyterv', label: 'AI Weboldal látványterv' },
      ]
    },
    relatedOfferings: [
      { title: 'Weboldal felmérő', link: '/latvanyterves-arajanlat', type: 'survey' },
      { title: 'Weboldal Kihívás', link: '/weboldal-kihivas', type: 'course' },
      { title: 'AI Weboldal landing', link: '/ai-weboldal-latvanyterv', type: 'service' },
    ],
    fbPost: `A Facebook oldal hasznos. De nem ugyanaz, mint egy saját weboldal.

A Facebook olyan, mint egy forgalmas piac. Jó ott jelen lenni, de nem te szabod a szabályokat. A saját weboldal viszont a te digitális otthonod: ott mutatod be magad, a szolgáltatásaidat, a referenciáidat, az ajánlataidat és ott tudsz igazán bizalmat építeni.

A cikkben megmutatom, miért fontos a saját weboldal akkor is, ha már van Facebook oldalad.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga`,
    related: ['weboldal-vagy-webshop', 'webshop-inditas-lepesrol-lepesre', 'hogyan-talaljanak-rad-google-ban']
  },

  // ─── 7. JELSZÓVÉDELEM, BIZTONSÁG, ADATMENTÉS ──────────────────
  {
    id: 'jelszovezetes-biztonsag',
    slug: 'jelszovezetes-biztonsag-adatmentes-amit-minden-v\u00e1llalkozonak-tudnia-kell',
    category: 'Digitális alapok',
    title: 'Jelszóvédelem, biztonság, adatmentés - amit minden vállalkozónak tudnia kell',
    excerpt: 'A digitális biztonság nem hackerfilmes para. Inkább olyan, mint a lakáskulcs, a pótkulcs és a biztosítás együtt - csak digitálisan.',
    readTime: '7 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/e3be903c2_jelszovezetes-biztonsag-adatmentes-amit-minden-vallalkozonak-tudnia-kell-01-borito.jpg',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/e3be903c2_jelszovezetes-biztonsag-adatmentes-amit-minden-vallalkozonak-tudnia-kell-01-borito.jpg',
      alt: 'Vállalkozói digitális biztonság: laptop, pajzs, felhőmentés, természetes és modern környezetben',
      aspectRatio: '16:9',
    },
    seoTitle: 'Jelszóvédelem, adatmentés és digitális biztonság vállalkozóknak | Digitális TudásTér',
    metaTitle: 'Jelszóvédelem, adatmentés és digitális biztonság vállalkozóknak',
    metaDesc: 'Jelszókezelő, kétlépcsős azonosítás, passkey és 3-2-1 adatmentési szabály — 5 alapvető biztonsági lépés, amit minden vállalkozónak be kell állítania.',
    metaDescription: 'Jelszókezelő, kétlépcsős azonosítás, passkey és 3-2-1 adatmentési szabály — 5 alapvető biztonsági lépés, amit minden vállalkozónak be kell állítania.',
    intro: 'A digitális biztonság nem hackerfilmes para. Inkább olyan, mint a lakáskulcs, a pótkulcs és a biztosítás együtt. Nem akkor kell vele foglalkozni, amikor már nem tudsz belépni a fiókodba, hanem előtte - amikor még nyugodtan, lépésről lépésre be tudod állítani.',
    empathyIntro: 'Ha úgy érzed, hogy a digitális biztonság valami nagy, ijesztő dolog, amivel "még majd kell foglalkozni", nem vagy egyedül. Sokan pont itt akadnak el: tudják, hogy kellene valamit csinálni, de nem tudják, mit, és félnek, hogy elrontják. A jó hír: nem kell mindent tudni. Elég néhány egyszerű alapbeállítás, ami 15 perc alatt megvan, és utána sokkal nyugodtabban alszol.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A jó jelszó nem az, amit te könnyen megjegyzel, hanem amit más nem tud kitalálni - ezért jobb, ha ezt nem az agyad, hanem egy jelszókezelő cipeli helyetted.',
      },
    ],
    sections: [
      {
        heading: 'Miért nem ez para, hanem biztosítás?',
        content: `Nem azért kell biztonság, mert mindenki hackerfilmben él, hanem mert egy elveszett hozzáférés, feltört Facebook, eltűnt Google fiók vagy elveszett laptop napokra leállíthat egy vállalkozást.

**Gondolj bele:**
- Ha valaki hozzáfér a Gmail-edhez, az egész életed ott van
- Ha a Facebook oldalad feltörik, az ügyfeleidet spamet küldhetsz a nevedben
- Ha a laptopod elromlik és nincs mentés, az összes fájlod elment
- Ha elfelejted egy fiók jelszavát és nincs recovery, örökre oda az adat

Ezek nem ijesztgetések - ezek a mindennapi valóság. És mindegyikre van egyszerű megoldás.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/c42799fc4_generated_image.png',
          alt: 'Jelszókezelő, egyedi jelszavak és kétlépcsős azonosítás — a digitális biztonság alapjai',
          revealDirection: 'left',
          overlayColor: 'purple',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Jelszókezelő - ne a fejedben tartsd',
        content: `A leggyakoribb hiba: ugyanazt a jelszót használod mindenhol. Ha egy helyen kiszivárog, minden fiókod sebezhető.

**A megoldás: jelszókezelő.** Ez egy program, ami:
- Minden jelszavadat biztonságosan tárolja (titkosítva)
- Csak egy mesterjelszót kell megjegyezned
- Új, erős jelszavakat generál neked
- Automatikusan kitölti a bejelentkezési mezőket

**Népszerű ingyenes opciók:** Bitwarden, Google Password Manager, Firefox Lockwise.

Ha még nem használsz jelszókezelőt, ma kezdd el. 10 perc, és utána soha többé nem kell jelszavakon gondolkodnod.`,
      },
      {
        heading: 'Kétlépcsős azonosítás (2FA) - a pótkulcs',
        content: `A jelszó az első lépés. A kétlépcsős azonosítás a második: beírod a jelszót, majd a telefonodra kap egy kódot, amit be kell írnod.

**Miért fontos?** Ha valaki megszerzi a jelszavadat, akkor sem tud belépni - mert nincs meg a telefonod.

**Hol állítsd be?** Mindenhol, ahol van: Gmail, Facebook, Instagram, banki appok, Google Workspace.

**Tipikus módszerek:**
- SMS kód (a leggyengébb, de jobb mint semmi)
- Google Authenticator / Microsoft Authenticator app (jobb)
- Biztonsági kulcs (a legerősebb, pl. YubiKey)`,
        image: null,
      },
      {
        heading: 'Passkey - a jövő jelszava',
        content: `A passkey egy új, egyszerűbb és biztonságosabb belépési mód. Nem klasszikus jelszót kell megjegyezned - hanem az eszközödön keresztül azonosítod magad például ujjlenyomattal, arcfelismeréssel vagy képernyőzárral.

**Miért jobb?**
- Nincs jelszó, amit el lehet lopni
- Az eszközöd a kulcs - csak te tudsz belépni
- Gyorsabb, mint jelszót beírni
- A Google, Apple, Microsoft mind támogatják

**Hol használható?** Gmail, Google fiók, Apple ID, Microsoft fiók, és egyre több weboldal.

Ha a telefonod vagy laptopod támogatja, érdemes bekapcsolni - egyszerűbb és biztonságosabb, mint a klasszikus jelszó.`,
      },
      {
        heading: 'Adatmentés - a digitális biztosítás',
        content: `Ha a laptopod elromlik, vagy a telefonod elveszik, minden függ attól: van-e mentés?

**3-2-1 szabály:**
- **3** másolat legyen minden fontos fájlból
- **2** különböző eszközön (pl. laptop + külső merevlemez)
- **1** másolat a felhőben (Google Drive, OneDrive, iCloud)

**A legegyszerűbb megoldás:** Használd a Google Drive-ot. Minden fájl automatikusan szinkronizál. Ha a laptopod elromlik, a fájlok ott vannak a felhőben.

**Ne feledd:** A Google Photos automatikusan mentheti a telefonod fotóit. Kapcsold be - ingyen, és soha nem vesznek el a képek.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/380baa3dd_generated_image.png',
          alt: '3-2-1 adatmentési szabály: 3 másolat, 2 különböző eszköz, 1 felhőben',
          revealDirection: 'right',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Jogosultságkezelés - kinek mit engedsz?',
        content: `Ha másokkal dolgozol (könyvelő, asszisztens, webes szakember), ne add oda a teljes fiókod hozzáférését.

**A megoldás: jogosultság szintek.**
- A Google Drive-ban megoszthatsz mappákat csak olvasásra, kommentre, vagy szerkesztésre
- A Facebook oldalon szerepet adhatsz valakinek (szerkesztő, admin) anélkül, hogy a fiókod jelszavát odaadnád
- A Google Workspace-ben felhasználói fiókokat hozz létre, nem a sajátodat használd

**Alapszabály:** Senkinek ne add oda a saját jelszavad. Ha valakinek hozzáférés kell, hozz létre neki saját fiókot, vagy használj jogosultságkezelést.`,
      }
    ],
    infographic: null,
    htmlInfographic: 'security-5-steps',
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Állíts be kétlépcsős azonosítást a Gmail-edre és a Facebook oldaladra',
        'Telepíts egy jelszókezelőt (Bitwarden vagy Google Password Manager)',
        'Kapcsold be a Google Drive szinkronizációt a fontos fájljaidra',
        'Ellenőrizd: a Google Photos automatikusan ment-e?',
        'Ha van Google Workspace, hozz létre külön fiókot a munkatársaknak',
      ],
    },
    cta: {
      text: 'Ha szeretnél biztonságosabb digitális alapokat,',
      subtitle: 'Kezdjük azzal, amit minden vállalkozónak érdemes beállítani.',
      buttons: [
        { link: '/vallalkozoi-digitalis-alapok', label: 'Vállalkozói Digitális Alapok' },
        { link: '/szamitogepes-alapok', label: 'Számítógépes alapok' },
        { link: '/konzultacio', label: 'Konzultáció' },
      ]
    },
    relatedOfferings: [
      { title: 'Google képzések', link: '/google-alapok', type: 'course' },
      { title: 'Okostelefon képzések', link: '/okostelefon-szamitogep', type: 'course' },
      { title: 'Számítógépes alapok', link: '/szamitogepes-alapok', type: 'course' },
      { title: 'Vállalkozói Digitális Alapok', link: '/vallalkozoi-digitalis-alapok', type: 'course' },
    ],
    fbPost: `A digitális biztonság nem hackerfilmes para. Inkább olyan, mint a lakáskulcs, a pótkulcs és a biztosítás együtt.

Nem akkor kell vele foglalkozni, amikor már nem tudsz belépni a fiókodba, eltűnt egy fontos fájl, vagy valaki furcsa dolgokat posztol a nevedben.

A cikkben egyszerűen összeszedtem, mit érdemes tudnia minden vállalkozónak jelszavakról, adatmentésről, kétlépcsős azonosításról és biztonságosabb belépésről.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/jelszovezetes-biztonsag-adatmentes-amit-minden-vallalkozonak-tudnia-kell`,
    related: ['digitalis-alapok-v\u00e1llalkozoknak', 'okostelefon-uzleti-eszkoznek', 'google-workspace-kezdoknek']
  },

  // ─── 8. 10 LEGJOBB INGYENES ESZKÖZ ────────────────────────────
  {
    id: 'a-10-legjobb-ingyenes-digitalis-eszkoz',
    slug: 'a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak',
    category: 'Vállalkozói eszközök',
    title: 'A 10 legjobb ingyenes digitális eszköz kisvállalkozóknak',
    excerpt: 'Nem az nyer, aki a legtöbb eszközt használja, hanem az, aki a megfelelő 3-at következetesen. Válassz, ne gyűjts.',
    readTime: '8 perc',
    image: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/73ebd2aac_generated_image.png',
    heroImage: {
      url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/73ebd2aac_generated_image.png',
      alt: 'Digitális eszközrendszer kisvállalkozóknak: kommunikáció, grafika, fájlkezelés, naptár és AI eszközök egységes rendszerben, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'A 10 legjobb ingyenes digitális eszköz kisvállalkozóknak | Digitális TudásTér',
    metaTitle: 'A 10 legjobb ingyenes digitális eszköz kisvállalkozóknak',
    metaDesc: 'Kezdőbarát lista és választási útmutató ingyenes digitális eszközökhöz kisvállalkozóknak, kommunikációhoz, grafikához, fájlkezeléshez és AI-hoz.',
    metaDescription: 'Kezdőbarát lista és választási útmutató ingyenes digitális eszközökhöz kisvállalkozóknak, kommunikációhoz, grafikához, fájlkezeléshez és AI-hoz.',
    intro: 'Nem az a cél, hogy legyen még 47 új appod, amit majd bűntudattal nem használsz. A cél az, hogy legyen néhány jól kiválasztott digitális eszközöd, ami tényleg segít a mindennapi vállalkozói munkában. Ebben a cikkben összeszedtem 10 hasznos ingyenes eszközt - de nem azért, hogy mindet használd, hanem hogy kiválaszd azt a 2-3-at, ami most tényleg segít.',
    empathyIntro: 'Sokan pontosan itt akadnak el: hallanak 10 új eszközről, letöltik mindet, és másnap nem használják egyiket sem. Nem veled van a baj - az agy nem tud 10 új dolgot egyszerre megtanulni. Válassz 2-3-at. Használd őket 2 hétig. Ha beválnak, maradnak. Ha nem, engedd el őket. Ez a módszer, nem az appgyűjtés.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'Nem az nyer, aki a legtöbb digitális eszközt használja, hanem az, aki a megfelelő 3-at következetesen használja.',
      },
    ],
    sections: [
      {
        heading: 'Kommunikáció és e-mail',
        content: `**Gmail:** Nem csak e-mail. A Google Workspace alapja - naptár, Drive, Docs, Sheets mind innen nyílik. Ha van Gmail-fiókod, már van egy digitális irodád.

**Google Chat:** A Google belső üzenetküldője - ha másokkal dolgozol a Workspace-ben, ez gyorsabb, mint az e-mailezés.

**WhatsApp Business:** Az ügyfélkommunikáció egyszerű eszköze. Külön vállalkozói profil, automatikus válaszok, statisztikák.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/6c948dba1_generated_image.png',
          alt: 'Digitális eszközök feladattípus szerint csoportosítva: kommunikáció, szervezés, grafika, fájlkezelés, AI és mérés',
          revealDirection: 'left',
          overlayColor: 'gradient',
          aspectRatio: '16:9',
        },
      },
      {
        heading: 'Szervezés és naptár',
        content: `**Google Calendar:** Az egyik legjobb ingyenes naptárapp. Küldhetsz meghívókat, emlékeztetőket, szinkronizál a telefonnal.

**Google Keep:** Jegyzetek, ötletek, listák. Egyszerű, gyors, a Drive-ba integrálva.

**Trello:** Projektmenedzsment kanban táblával. Ha több projektet csinálsz egyszerre, ez segít átlátni.`,
      },
      {
        heading: 'Grafika és design',
        content: `**Canva:** A legnépszerűbb online grafikai eszköz. Sablonok, fotók, AI funkciók. Kezdőknek is érthető.

**Google Slides:** Prezentációkészítő - ha pitch-et vagy ajánlatot mutatsz, ez ingyenes és egyszerű.`,
      },
      {
        heading: 'Fájlkezelés és dokumentumok',
        content: `**Google Drive:** 15 GB ingyenes tárhely. Minden fájl egy helyen, minden eszközről elérhető.

**Google Docs és Sheets:** Word és Excel helyett, ingyen. Automatikusan ment, megosztható, közösen szerkeszthető.`,
        image: {
          url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/1cc49457c_a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak-02-kezdo-csomag-vizual-gmail-drive-canva-naptar-sheets-.jpg',
          alt: 'Kezdő digitális eszközcsomag: Gmail, Drive, Canva, Naptár, Sheets és ChatGPT egy áttekinthető rendszerben',
          revealDirection: 'right',
          overlayColor: 'orange',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'AI segítség',
        content: `**ChatGPT:** Szövegírás, ötletelés, magyarázatok. Ingyenes verzió is elég a legtöbb feladathoz.

**Google Gemini:** A Google AI asszisztense - beépítve a Workspace-be. Segít a Gmailben, Docsban, Sheetsben.

**Canva Magic Studio:** AI-alapú grafika generálás, szövegírás, design javaslatok.`,
      },
      {
        heading: 'Webs jelenlét és mérés',
        content: `**Google Analytics:** Ha van weboldalad, ez megmutatja, honnan jönnek a látogatók, mit csinálnak az oldalon.

**Google Search Console:** Megmutatja, milyen kulcsszavakra találnak meg a Google-ben. Ingyenes és kötelező, ha weboldalad van.

**Google Forms:** Kérdőívek, űrlapok, felmérések percek alatt. A válaszok automatikusan gyűlnek egy Sheets táblázatba.`,
      },
      {
        heading: 'Ügyfélkezelés és számlázás',
        content: `**Google Contacts:** A Google névjegyzéke - ha Workspace-et használsz, az ügyfelek egy helyen vannak.

**Billingo / Számlázz.hu:** Magyar számlázó szoftverek. Ingyenes próbaverzióval indulnak, utána olcsóak. Nem digitális marketing eszköz, de nélkülözhetetlen.`,
      },
      {
        heading: 'Hogyan válassz? - ne mindet, csak a megfelelőt',
        content: `Nem kell mindet használni. Válassz a problémád alapján:

**Ha a kommunikáció a baj:** Gmail + WhatsApp Business
**Ha a szervezés a baj:** Google Calendar + Google Keep
**Ha a grafika a baj:** Canva
**Ha a fájlkezelés a baj:** Google Drive + Docs + Sheets
**Ha az ötletelés a baj:** ChatGPT + Gemini
**Ha a mérés a baj:** Google Analytics + Search Console

Kezdő csomag: Gmail + Drive + Canva + ChatGPT. Ezek a 4, amivel a legtöbb vállalkozói feladat megoldható.`,
      }
    ],
    infographic: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/0d81e32c9_a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak-03-milyen-eszkozt-valassz-ha-ez-a-problemad-dontesi-fa.jpg',
      alt: 'Milyen eszközt válassz, ha ez a problémád? Döntési fa: kommunikáció, szervezés, grafika, fájlkezelés, AI vagy mérés',
      aspectRatio: '1:1',
    },
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Válassz ki 2-3 eszközt a listából, ami a legnagyobb problémádat oldja meg',
        'Használd őket 2 hétig - minden nap legalább egyszer',
        'Ha beválik, marad. Ha nem, engedd el és próbálj másikat',
        'Ne telepíts többet 3-nál - az agy nem tud egyszerre több új dolgot tanulni',
      ],
    },
    cta: {
      text: 'Ha szeretnéd tudni, melyik eszközt mire használd, ne appokat gyűjts, hanem rendszert építs.',
      subtitle: 'A Google All-in és a Canva Alapok képzés segít elsajátítani a legfontosabbakat.',
      buttons: [
        { link: '/tanfolyamok/google-all-in', label: 'Google All-in' },
        { link: '/tanfolyamok/canva-alapok', label: 'Canva Alapok' },
      ]
    },
    relatedOfferings: [
      { title: 'Vállalkozói Digitális Alapok', link: '/vallalkozoi-digitalis-alapok', type: 'course' },
      { title: 'Google All-in', link: '/tanfolyamok/google-all-in', type: 'course' },
      { title: 'Canva Alapok', link: '/tanfolyamok/canva-alapok', type: 'course' },
      { title: 'AI Alapozó', link: '/ai-alapozas', type: 'course' },
    ],
    fbPost: `Nem az a cél, hogy legyen még 47 új appod, amit majd bűntudattal nem használsz.

A cél az, hogy legyen néhány jól kiválasztott digitális eszközöd, ami tényleg segít a mindennapi vállalkozói munkában.

Kommunikáció, grafika, fájlkezelés, naptár, táblázatok, AI, szervezés - ebben a cikkben összeszedtem 10 hasznos ingyenes eszközt kisvállalkozóknak.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak`,
    related: ['digitalis-alapok-v\u00e1llalkozoknak', 'hogyan-automatizald-az-ugyfelkezelesed', 'email-marketing-kezdoknek']
  },

  // ─── 9. OKOSTELEFON MINT ÜZLETI ESZKÖZ ────────────────────────
  {
    id: 'okostelefon-uzleti-eszkoznek',
    slug: 'okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar',
    category: 'Digitális alapok',
    title: 'Okostelefon mint üzleti eszköz - mini iroda a zsebedben',
    excerpt: 'A telefonod valószínűleg sokkal többet tud, mint amennyit most használsz belőle. Sokszor egy fél iroda ott van a zsebedben.',
    readTime: '7 perc',
    image: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/b2a56c1e1_okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar-01-borito.png',
    heroImage: {
      url: 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/b2a56c1e1_okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar-01-borito.png',
      alt: 'Vállalkozó útközben intézi a naptárt, kommunikációt és dokumentumokat telefonjáról, felirat nélkül',
      aspectRatio: '16:9',
    },
    seoTitle: 'Okostelefon mint üzleti eszköz - mini iroda a zsebedben | Digitális TudásTér',
    metaTitle: 'Okostelefon mint üzleti eszköz - mini iroda a zsebedben',
    metaDesc: 'Okostelefon mint üzleti eszköz: e-mail, naptár, dokumentumszkennelés, ügyfélkommunikáció és bankolás telefonról — 10 feladat, ami elintézhető.',
    metaDescription: 'Okostelefon mint üzleti eszköz: e-mail, naptár, dokumentumszkennelés, ügyfélkommunikáció és bankolás telefonról — 10 feladat, ami elintézhető.',
    intro: 'A telefonod valószínűleg sokkal többet tud, mint amennyit most használsz belőle. E-mail, naptár, dokumentum szkennelés, ügyfélkommunikáció, fotózás, Drive, bankolás, posztolás, jegyzetelés - sokszor egy fél iroda ott van a zsebedben. Csak tudni kell, mit hol találsz, és hogyan használd biztonságosan.',
    empathyIntro: 'Sokan azért nem használják ki a telefonjukat, mert félnek, hogy elrontanak valamit. Nem kell mindent tudni - elég néhány biztonságos alapmozdulat. Nem fogod elrontani a telefont. Nem fogsz törölni semmit. Csak próbáld ki - és meglátod, mennyivel könnyebb lesz a vállalkozói életed.',
    funFacts: [
      {
        title: 'Fun fact',
        text: 'A legtöbb vállalkozónál már ott van a zsebben egy mini iroda - csak sokan még mindig úgy használják, mintha csak csörgésre lenne jó.',
      },
    ],
    sections: [
      {
        heading: 'E-mail és naptár - telefonról is profin',
        content: `**Gmail app:** Nem csak olvasni lehet. Válaszolni, címkézni, szűrni, fájlokat csatolni - mindezt telefonról. Ha ügyfél ír, nem kell várni, amíg hazaérsz a laptopig.

**Google Calendar:** Minden időpont a zsebedben. Meghívókat küldhetsz, emlékeztetőket állíthatsz be. Ha valaki időpontot kér, egyből nézheted, mikor vagy szabad.

**Tipp:** Állíts be naptér értesítéseket - 15 perccel a megbeszélés előtt emlékeztessen a telefonod.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/27d9a3d92_generated_image.png',
          alt: 'Ügyfélkommunikáció és időpontkezelés telefonról: naptár, üzenetküldés és videóhívás',
          revealDirection: 'left',
          overlayColor: 'gradient',
          aspectRatio: '4:3',
        },
      },
      {
        heading: 'Dokumentum szkennelés - a zsebedben szkenner',
        content: `Nem kell szkenner. A telefonod kamera egyben szkenner is.

**Google Drive app:** Nyisd meg, kattints a "+" gombra, válaszd a "Szkennel" opciót. Fotózd le a dokumentumot - az app automatikusan kimetszi, kiegyenesíti, és PDF-be menti.

**Miért hasznos?**
- Egy papír alapú szerződést azonnal digitalizálsz
- Egy számlát azonnal elküldesz a könyvelőnek
- Egy recepcióson kapott papírt azonnal elmentesz

**Tip:** A CamScanner app is jó, de a Google Drive beépített szkennere ingyenes és elég a legtöbb feladathoz.`,
        image: {
          url: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/edd30c0f4_generated_image.png',
          alt: 'Dokumentum szkennelése telefonnal és automatikus feltöltés a felhőbe',
          revealDirection: 'right',
          overlayColor: 'purple',
          aspectRatio: '16:9',
        },
      },
      {
        heading: 'Fotózás vállalkozói célokra',
        content: `A telefonod kamera egyre jobb - sokszor elég a vállalkozói fotózásra.

**Mire jó?**
- Termékfotók webshophoz vagy social media-hoz
- Eseményfotók
- Referencia fotók
- "Környezet" fotók - az irodád, a műhelyed, a munkafolyamat

**Tippek jobb fotókhoz:**
- Természetes fényben fotózz (ablak mellett, ne műfényben)
- Tisztítsd meg a lencsét (ujjlenyomat rontja a minőséget)
- Használj rácsot a kompozícióhoz
- Többet fotózz - a jó fotó kiválasztás kérdése

**App:** A natív kamera app elég a legtöbb feladathoz. Ha szerkeszteni akarod, a Canva vagy a Google Photos is jó.`,
      },
      {
        heading: 'Bankolás és fizetés telefonról',
        content: `A legtöbb bank appja ma már teljes értékű - utalás, számlázás, kártyakezelés mind a telefonról.

**Mire figyelj:**
- Mindig használd a bank saját appját, ne böngészőből
- Állíts be kétlépcsős azonosítást
- Ne végezz banki műveletet nyilvános WiFi-n

**Google Pay / Apple Pay:** Ha beállítod, a telefonoddal fizethetsz az üzletekben is. Nem kell a bankkártya - csak a telefon a terminálhoz érintve.`,
      },
      {
        heading: 'Ügyfélkommunikáció és közösségi posztok',
        content: `**WhatsApp Business:** Külön vállalkozói profil, automatikus válaszok, statisztikák. Ha ügyfelekkel kommunikálsz, ez a legjobb eszköz.

**Facebook / Instagram app:** Posztolhatsz, storyt készíthetsz, hirdetést kezelhetsz - mind a telefonról. Ha útközben vagy, nem kell várni a laptopig.

**Tipp:** Állíts be egy "Szerkesztő" vagy "Közreműködő" jogosultságot másnak a Facebook oldalon, ha valaki segít a posztolásban.`,
      },
      {
        heading: 'Jegyzetelés és ötletelés',
        content: `**Google Keep:** Gyors jegyzetek, listák, ötletek. Ha valami eszedbe jut, azonnal írd le - ne bízz a memóriádra.

**Google Docs:** Ha hosszabb szöveget írsz, a Docs app is jó telefonról. Persze nem olyan kényelmes, mint laptopról, de vészhelyzetben megteszi.

**ChatGPT app:** Beszélgethetsz az AI-jal telefonról is. Ha valami eszedbe jut (pl. poszt ötlet, ajánlat szöveg), mond el a ChatGPT-nek - és megkapod a vázlatot.`,
      },
      {
        heading: '10 dolog, amit ma már telefonról is elintézhetsz',
        content: `1. **Számla ellenőrzés** - megkapod e-mailben, megnyitod, elolvasod
2. **E-mail válasz** - akár útközben is
3. **Naptárkezelés** - időpontok, megbeszélések
4. **Fotózás** - termék, esemény, referencia
5. **Dokumentum szkennelés** - papír alapú szerződésből PDF
6. **Bankolás** - utalás, egyenleg, kártyakezelés
7. **Ügyfélkommunikáció** - WhatsApp, e-mail, social
8. **Közösségi poszt** - Facebook, Instagram, story
9. **Drive elérés** - minden fájl, mindenhol
10. **Jegyzetelés** - ötletek, listák, feladatok`,
      }
    ],
    infographic: null,
    htmlInfographic: 'smartphone-10-tasks',
    checklist: {
      title: 'Ezt próbáld ki ma',
      items: [
        'Telepítsd a Google Drive appot (ha még nincs) és próbáld ki a szkennelést',
        'Állíts be egy Google Naptár értesítést a következő megbeszélésedre',
        'Fotózz le egy terméket/szolgáltatást természetes fényben',
        'Próbáld ki a WhatsApp Business vagy a ChatGPT appot',
      ],
    },
    cta: {
      text: 'Ha szeretnéd, hogy a telefonod ne csak csörögjön, hanem tényleg segítsen a vállalkozásodban,',
      subtitle: 'Nézd meg az okostelefonos képzéseinket.',
      buttons: [
        { link: '/tanfolyamok/android-iphone-alapismeretek', label: 'Okostelefon alapok' },
        { link: '/tanfolyamok/android-iphone-tippek', label: 'Telefon tippek' },
        { link: '/tanfolyamok/google-drive', label: 'Google Drive képzés' },
      ]
    },
    relatedOfferings: [
      { title: 'Okostelefon alapok', link: '/tanfolyamok/android-iphone-alapismeretek', type: 'course' },
      { title: 'Telefon tippek', link: '/tanfolyamok/android-iphone-tippek', type: 'course' },
      { title: 'Google Drive képzés', link: '/tanfolyamok/google-drive', type: 'course' },
      { title: 'iOS/Android képzés', link: '/ios-android', type: 'course' },
    ],
    fbPost: `A telefonod valószínűleg sokkal többet tud, mint amennyit most használsz belőle.

E-mail, naptár, dokumentum szkennelés, ügyfélkommunikáció, fotózás, Drive, bankolás, posztolás, jegyzetelés - sokszor egy fél iroda ott van a zsebedben.

Csak tudni kell, mit hol találsz, és hogyan használd biztonságosan.

A cikkben megmutatom, mit intézhetsz el ma már okostelefonról vállalkozóként.

Olvasd el itt:
https://digitalistudaster.hu/tudastar/okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar`,
    related: ['digitalis-alapok-v\u00e1llalkozoknak', 'jelszovezetes-biztonsag', 'google-drive-docs-sheets']
  },
];