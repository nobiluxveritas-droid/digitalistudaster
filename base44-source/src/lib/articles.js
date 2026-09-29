import { ENHANCED_ARTICLES } from './enhancedArticles';
import { ENHANCED_ARTICLES_BATCH2 } from './enhancedArticlesBatch2';
import { ENHANCED_ARTICLES_BATCH3 } from './enhancedArticlesBatch3';
import { ENHANCED_ARTICLES_BATCH4 } from './enhancedArticlesBatch4';
import { ENHANCED_ARTICLES_BATCH5 } from './enhancedArticlesBatch5';
import { applyDTTImages } from './dttImages';

const ALL_ENHANCED = [...ENHANCED_ARTICLES, ...ENHANCED_ARTICLES_BATCH2, ...ENHANCED_ARTICLES_BATCH3, ...ENHANCED_ARTICLES_BATCH4, ...ENHANCED_ARTICLES_BATCH5];

const _originalArticles = [
  // ─── AI ÉRTHETŐEN ───────────────────────────────────────────────────
  {
    id: 'mi-az-a-chatgpt',
    slug: 'mi-az-a-chatgpt-es-hogyan-segithet-vallalkozasodban',
    category: 'AI érthetően',
    title: 'Mi az a ChatGPT, és hogyan segíthet a vállalkozásodban?',
    excerpt: 'Hallottad már a nevet, de nem tudod, mire jó? Mutatjuk, hogyan tud az AI valóban segíteni egy kis vállalkozásnak - felesleges technikai zsargon nélkül.',
    readTime: '6 perc',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800',
    seoTitle: 'Mi az a ChatGPT és hogyan segíthet vállalkozásodban? | Digitális TudásTér',
    metaDesc: 'Érthetően elmagyarázzuk, mi az a ChatGPT, mire jó egy kis vállalkozásban, és hogyan kezdd el használni - technikai előismeret nélkül.',
    intro: 'Lehet, hogy már sokszor hallottad a ChatGPT nevét. Kollégák emlegetik, újságok írnak róla, valaki az ismerősei közül "már mindent ezzel csinál". De te még mindig nem tudod pontosan, mi ez, mire jó, és hogy neked - egy kisebb vállalkozásnak vagy magánszemélynek - megéri-e egyáltalán foglalkozni vele. Ez a cikk neked szól.',
    sections: [
      {
        heading: 'Első lépés: mi is az a ChatGPT valójában?',
        content: `A ChatGPT egy mesterséges intelligencia alapú szöveg- és beszélgetőprogram. Az OpenAI nevű cég fejlesztette, és lényegében azt tudja, hogy emberszerűen válaszol a kérdéseidre, segít szövegeket írni, ötleteket generálni, magyarázatokat adni, feladatokat elvégezni - és mindezt természetes, köznapi magyarul (vagy bármely más nyelven) teszi.

Nem egy keresőmotor. Nem egy lexikon. Hanem egy intelligens "asszisztens", akivel párbeszédet folytatsz, és aki reagál arra, amit mondasz.

Gondolj rá úgy, mint egy nagyon olvasott, türelmes kolléga, aki soha nem fárad el, nem ítélkezik, és mindig rendelkezésre áll - még éjjel kettőkor is.`
      },
      {
        heading: 'Mire tudod használni a mindennapi vállalkozói életben?',
        content: `Rengetegen azt hiszik, hogy a ChatGPT csak programozóknak vagy "tech srácoknak" való. Ez tévedés. Nézzük meg, mit tud egy egyszerű kisvállalkozó is napi szinten:

**Szövegírás és kommunikáció:** Írasd meg vele a közösségi médiás bejegyzéseidet, az e-mail sablonokat, az ajánlatleveleidet vagy a weboldal szövegét. Csak mondj el pár mondatot arról, mit szeretnél, és ő megfogalmazza - elegánsan, érthetően.

**Ötletelés:** Nem tudsz jó ajánlatot kigondolni? Nem jut eszedbe, mit posztolj? Kérdezd meg a ChatGPT-t. Adj néhány kiindulópontot, és percek alatt 10 ötletet kapsz, amiből kiválaszthatod a legjobbat.

**Válaszadás ügyfeleknek:** Írasd meg vele az ügyfélszolgálati válaszokat, az GYIK-ot a weboldaladra, vagy éppen az elutasítás diplomatikus megfogalmazását.

**Fordítás és nyelvhelyesség:** Ha nem vagy biztos egy mondat helyességében, egyszerűen kérdezd meg: "Helyesen van ez a mondat?" - és azonnal kapsz visszajelzést.`
      },
      {
        heading: 'Mitől félnek az emberek, és mi az igazság?',
        content: `Sokan attól tartanak, hogy a ChatGPT "elveszi a munkájukat", vagy hogy az általa írt szövegek hamisak, megbízhatatlanok. Ezek az aggodalmak részben érthetők, de nem teljesen megalapozottak.

**A félelem:** "Ha AI ír helyettem, az nem hiteles."
**A valóság:** A ChatGPT az alapot adja, te pedig testreszabod. A hangodat, az értékeidet, a személyiségedet te viszed bele. Ő a "vázlat", te a "végeredmény".

**A félelem:** "Biztos tele lesz hibákkal."
**A valóság:** Tényleg előfordul, hogy pontatlan információt ad - ezért fontos, hogy te mindig ellenőrizd, amit kiadod a kezedből. Nem helyettesíti a szakértelmedet, hanem kiegészíti.

**A félelem:** "Nem értek hozzá, biztos bonyolult."
**A valóság:** Annyi az egész, hogy bemész a chat.openai.com oldalra, regisztrálsz (ingyenes), és elkezdesz írni - magyarul. Ennyi.`
      },
      {
        heading: 'Hogyan kezdd el? Egy egyszerű próba, amit ma elvégezhetsz',
        content: `Ha még sosem próbáltad, itt egy egyszerű feladat, amivel ma el lehet kezdeni:

1. Menj a **chat.openai.com** oldalra és regisztrálj ingyenesen.
2. Írj be valamit, ami jelenleg bosszantó vagy nehézkes a munkádban. Például: *"Szeretnék egy rövid Facebook-bejegyzést írni, amellyel bemutatom az új szolgáltatásomat. A szolgáltatás neve: [X], és a célközönség: [Y]. Segíts megfogalmazni 3 verzióban."*
3. Nézd meg, mit kapsz. Módosíts, kérj alternatívákat, finomítsd.

Garantáljuk, hogy az első 15 perc után már nem lesz ismeretlen az eszköz - és talán már egy hasznosítható szöveggel is gazdagabb leszel.`
      },
      {
        heading: 'A ChatGPT korlátai - amikkel érdemes tisztában lenni',
        content: `Az AI nem mindenható. Vannak területek, ahol korlátai vannak:

- **Nem ismeri a legfrissebb eseményeket** (hacsak nem internetkapcsolatos verzióval dolgozol)
- **Előfordulhatnak pontatlanságok**, különösen jogszabályi, orvosi vagy pénzügyi kérdéseknél
- **Nem helyettesíti az emberi ítélőképességet** - a döntéseket mindig neked kell meghozni
- **Nem ismer téged személyesen** - mindig add meg a kontextust, ha releváns

Ezekkel együtt is az egyik leghasznosabb eszköz, amit egy vállalkozó ma ingyen elérhet.`
      },
      {
        heading: 'Összefoglalás: érdemes belevágni?',
        content: `Igen - különösen, ha kisvállalkozóként egyedül dolgozol, és nincs copywritered, marketingesed, asszisztensed. A ChatGPT pont ezt az ürességet tudja betölteni: az "időhiányos egyszemélyes csapat" melletti intelligens segítő szerepét.

Nem kell mindent másnak adnod ki, és nem kell mindent egyedül kitalálnod. Próbáld ki - és nézd meg, hol tud valóban tehermentesíteni a napi rutinban.`
      }
    ],
    cta: {
      text: 'Megtanulnád a ChatGPT-t és az AI eszközöket használni?',
      buttons: [
        { link: '/ai-alapozas', label: 'AI Alapozás tanfolyam' },
        { link: 'https://chat.openai.com', label: 'Próbáld ki most (ingyenes)' },
      ]
    },
    related: ['5-modja-ahogy-az-ai-megkonnyi', 'ai-vs-emberek-mitol-felsz', 'hogyan-automatizald-az-ugyfelkezelesed']
  },

  {
    id: '5-modja-ahogy-az-ai-megkonnyi',
    slug: '5-modja-ahogy-az-ai-megkonnyi-a-mindennapjaidat',
    category: 'AI érthetően',
    title: '5 módja, ahogy az AI megkönnyítheti a mindennapjaidat',
    excerpt: 'Konkrét, gyakorlati példák arra, hogyan spórolhat időt és energiát egy kisvállalkozónak az AI - ma, ingyen, azonnal.',
    readTime: '5 perc',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
    seoTitle: '5 módja, ahogy az AI megkönnyítheti a mindennapjaidat | Digitális TudásTér',
    metaDesc: 'Praktikus AI tippek kisvállalkozóknak: hogyan spórolhatsz időt és energiát mesterséges intelligenciával a munkád minden területén.',
    intro: 'Az AI-ról sokan úgy beszélnek, mintha egy jövőbeli dolog lenne. Pedig már ma is itt van - és egy átlagos kisvállalkozó is rengeteg időt és energiát tud spórolni vele, ha tudja, mire használja. Összeszedtük az 5 leggyakorlatibb felhasználási területet.',
    sections: [
      {
        heading: '1. Szövegírás: vége a papír előtti üres nézésnek',
        content: `Mennyit töltesz azzal, hogy megpróbálsz "jól fogalmazni"? Egy email megírása, egy közösségi poszt összerakása, egy ajánlat megfogalmazása - mind időt rabolnak. Az AI ebben az első pillanattól segít.

Írd be, mit szeretnél közölni (pár mondatban, magyarul, informálisan), és kérd meg, hogy fogalmazza meg üzleti levelezés stílusában, vagy lazán a Facebookra, vagy professzionálisan a weboldalra. 3 verzióban. Aztán válassz.

Egy tapasztalt vállalkozó szerint: *"Mióta ChatGPT-vel kezdem a szövegeket, a felét a idő alatt végzem el, amit korábban rászántam."*`
      },
      {
        heading: '2. Ügyfélkommunikáció: sablonok, amik valóban emberiek',
        content: `A legtöbb vállalkozónak van 5-10 olyan email-szituáció, ami visszatérően megjelenik: ajánlatkérésre válasz, fizetési emlékeztető, elutasítás, köszönet a megrendelésért, reklamáció kezelése.

Ezeket egyszer, jól megcsinálod az AI-val - és utána csak néhány sort személyre szabsz. Nem kell minden egyes alkalommal nulláról kezdeni. Az AI segít abban, hogy a sablon ne is tűnjön sablonnak: természetes, meleg, mégis professzionális legyen.`
      },
      {
        heading: '3. Ötletelés és tartalomterv: ne egyedül üljél az üres lappal',
        content: `Milyen posztokat írjak a következő hónapban? Milyen ajánlatot csináljak? Milyen témákra keresnek az ügyfeleim? Mit kérdeznek tőlem leggyakrabban?

Ezekre a kérdésekre az AI perceken belül ad ötleteket - ha jól kérdezed. Mondd el, mi a vállalkozásod, ki a célközönséged, és kérd egy 4 hetes tartalomterv vázlatát. Nem lesz tökéletes elsőre - de el fog indítani, és már nem kell az üres lappal küzdened.`
      },
      {
        heading: '4. Tanulás és utánajárás: megérteni bármit, gyorsan',
        content: `Nem értesz valami adózási kérdéshez? Nem tudsz dönteni két platform között? Hallottál valamit a GDPR-ról, de nem tudod, mi az pontosat?

Az AI kiváló "oktatóeszköz": egyszerű, érthető magyarázatot ad bármilyen komplex témáról - az odakerülő a szintedhez igazodva. Mondd meg, hogy "kezdőként, egyszerűen" szeretnél valamit megérteni, és más hangnemben fog válaszolni, mint ha szakembernek írna.

Természetesen jogi vagy pénzügyi döntéseknél mindig kérj szakemberi véleményt is - de az előzetes tájékozódáshoz az AI kiválóan megfelel.`
      },
      {
        heading: '5. Weboldal és marketing szövegek: amik tényleg eladnak',
        content: `A "Rólunk" szöveg, az "Ajánlataink" oldal, az "Elvállalt munkák" bemutató - ezeket sokan éveken át halogatják, mert "nem jön ki belőlük jó szöveg". Az AI segít nekiindulni.

Mondd el az AI-nak: ki vagy, mit csinálsz, kinek, miben vagy más a többiektől - és kérd meg, hogy írjon egy bemutatkozó szöveget a weboldaladra. Aztán finomítsd a saját hangodra. Ez nem "csalás" - ez okos eszközhasználat.`
      },
      {
        heading: 'Összefoglalás: az AI nem ellenséged, hanem a kollégád',
        content: `A mesterséges intelligencia nem elveszi a munkádat, hanem megsokszorozza a kapacitásodat. Ott segít, ahol eddig egyedül küzdöttél: szövegírásban, kommunikációban, ötletelésben, tanulásban és marketing tartalmak elkészítésében.

Kezdj el kis lépésekkel - és hamarosan rájössz, hogy nem is tudsz nélküle élni.`
      }
    ],
    cta: {
      text: 'Érdekel az AI a munkában?',
      buttons: [
        { link: '/ai-a-munkaban', label: 'AI a munkában tanfolyam' },
        { link: '/ai-alapozas', label: 'AI Alapozás (kezdőknek)' },
      ]
    },
    related: ['mi-az-a-chatgpt', 'ai-vs-emberek-mitol-felsz', 'hogyan-automatizald-az-ugyfelkezelesed']
  },

  {
    id: 'ai-vs-emberek-mitol-felsz',
    slug: 'ai-vs-emberek-mitol-felsz-es-miert-nem-kell',
    category: 'AI érthetően',
    title: 'AI vs. emberek - mitől félsz, és miért nem kell?',
    excerpt: 'Mindenki AI-ról beszél, te meg még azt sem tudod, hol kezdd? Nem vagy lemaradva. Az AI nem elveszi az értékedet, hanem felnagyíthatja, amit jól tudsz.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    heroImage: {
      url: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200',
      alt: 'Magyar kisvállalkozó laptop előtt, mellette barátságos AI asszisztens hologramként, sötétlila-narancs digitális háttér',
      aspectRatio: '16:9',
    },
    seoTitle: 'AI vs. emberek - mitől félünk, és miért nem kell? | Digitális TudásTér',
    metaTitle: 'AI vs. emberek - mitől félünk, és miért nem kell?',
    metaDesc: 'Érthető, emberi útmutató kezdőknek arról, hogyan segíthet az AI a munkában, vállalkozásban és mindennapokban félelem nélkül.',
    metaDescription: 'Érthető, emberi útmutató kezdőknek arról, hogyan segíthet az AI a munkában, vállalkozásban és mindennapokban félelem nélkül.',
    intro: 'Ismerős, amikor mindenki AI-ról beszél, te meg még azt sem tudod pontosan, hol kezdjem? Nyugodj meg - ez teljesen normális. Nem késtél le semmiről. Az AI nem azért van, hogy helyetted gondolkodjon, hanem azért, hogy melletted dolgozzon. Ha megtanulod használni, nem elviszi az értékedet, hanem felnagyítja azt, amit már amúgy is jól csinálsz.',
    empathyIntro: 'Ha ezt érzed, nem vagy egyedül. A legtöbb ember első reakciója az AI-ra valami kellemetlen bizonytalanság. Nem tudod, mit várod tőle, nem tudod, mit írj be, és titkon azon gondolkozol, vajon lemaradtál-e már a többiektől. A válasz: nem. Még pontosan jókor vagy. Az AI nem attól működik jól, hogy valaki okosabb nálad, hanem attól, hogy te pontosabban kéred meg arra, amiben segítenie kell.',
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
          url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
          alt: 'AI félelmek kártyákon: Elveszi a munkám? Nem értem. Túl bonyolult. Mit írjak be?',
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
          url: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800',
          alt: 'AI mint segítőtárs: ötletelés, szövegírás, adminisztráció, ügyfélszolgálat ikonokkal',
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

Dolgozz általánosan: "egy közepes méretű szépségszalon" helyett ne add meg a salon nevét és a tulaj adóazonosítóját. Ez az egyszerű óvatosság elegendő a mindennapi felhasználáshóz.`,
      },
      {
        heading: 'Nem késtél le - még pontosan jókor vagy',
        content: `Az AI eszközök ma már nem opcionálisak abban az értelemben, hogy akik nem használják, hátrányba kerülnek. De ez nem fenyegetés - hanem lehetőség. Pont úgy, mint amikor az internet megjelent: akik megtanulták, profitáltak belőle.

A félelem természetes. Ismeretlen dolgoktól mindenki tart. De az ismerős már nem félelmes. Adj magadnak esélyt - kísérletezz, próbálgasd, és nézd meg, mi segít.`,
      }
    ],
    infographic: {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      alt: 'Infografika: 3 dolog, amiben az AI segít - 3 dolog, amiben te döntesz',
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
      subtitle: 'Nézd meg az AI Alapozó képzést, vagy töltsd ki az AI automatizációs felmérőt.',
      buttons: [
        { link: '/ai-alapozas', label: 'AI Alapozó képzés' },
        { link: '/ai-automatizacio-felmero', label: 'AI automatizációs felmérő' },
        { link: '/ai-otthon', label: 'AI Otthon képzés' },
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

  // ─── GOOGLE TIPPEK ───────────────────────────────────────────────────
  {
    id: 'google-workspace-kezdoknek',
    slug: 'google-workspace-kezdoknek-minden-amit-tudnod-kell',
    category: 'Google tippek',
    title: 'Google Workspace kezdőknek: minden, amit tudnod kell',
    excerpt: 'A Google Workspace (Drive, Docs, Gmail, Meet) egy teljes digitális irodát ad ingyen - de sokan nem tudják, mit nyújthat. Magyarázunk.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800',
    seoTitle: 'Google Workspace kezdőknek | Digitális TudásTér',
    metaDesc: 'Ismerd meg a Google Workspace eszközeit: Drive, Docs, Sheets, Gmail, Meet - és tudd meg, hogyan segítenek egy kisvállalkozónak a munkában.',
    intro: 'Ha van Gmail-fiókod, már rendelkezel a Google egyik legnagyobb értékével: a Workspace alapcsomagjával. De a legtöbben csak az emailt használják - miközben ingyen hozzáférhetnek egy teljes digitális irodához. Mutatjuk, mi mindent tartalmaz, és mire jó valójában.',
    sections: [
      {
        heading: 'Mi az a Google Workspace?',
        content: `A Google Workspace (korábban G Suite) egy online eszközkészlet, amelyet a Google fejleszt. Az ingyenes verzió tartalmaz:

- **Gmail** – email, de okosabb, mint gondolnád
- **Google Drive** – felhőalapú tárhely (15 GB ingyenesen)
- **Google Docs** – Word-szerű szövegszerkesztő online
- **Google Sheets** – Excel-szerű táblázatkezelő online
- **Google Slides** – prezentációkészítő
- **Google Meet** – videókonferencia
- **Google Forms** – kérdőívek, megrendelőlapok
- **Google Calendar** – naptár és időpontfoglalás

Mindez ingyenesen elérhető egy Gmail-fiókkal. Ha vállalkozásként szeretnéd használni saját domain névvel, van fizetős verzió is - de kezdőknek az ingyenes is kiváló.`
      },
      {
        heading: 'Google Drive: a digitális fiókos szekrény',
        content: `A Drive lényege: minden fájlod a felhőben van, bármely eszközről elérheted, és megoszthatod másokkal. Vége az "emailbe küldöm magamnak" vagy "elveszett a pendrive-on" korszakának.

**Miért hasznos egy vállalkozónak?**
- Az összes számlád, szerződésed, képed egy helyen és biztonságban
- Megoszthatod egy könyvelőddel, partnereddel - szerkesztési vagy csak olvasási joggal
- Nem foglal helyet a gépen
- Automatikusan mentve van - nincs "elfelejtettem menteni" probléma

Rendezd mappákba (Ügyfelek, Számlák 2024, Képek, Weboldal anyagok) és máris sokkal szervesebb lesz a digitális életed.`
      },
      {
        heading: 'Google Docs és Sheets: az irodai szoftver, amit nem kell megvenni',
        content: `A Microsoft Word és Excel drága. A Google Docs és Sheets ingyenes - és az alapfunkciókban gyakorlatilag ugyanannyit tud.

**Google Docs:** Ajánlatlevelet írsz? Blogcikket szerkesztesz? Szerződést készítesz? Ezt csináld Docsban. Automatikusan menti, megjeleníti a módosításokat, kommentálni lehet, és egyszerre többen szerkeszthetik.

**Google Sheets:** Vevőlistát vezetsz? Kiadásokat követsz? Árkalkulációt csinálsz? A Sheets tökéletes ezekre. Nincs szükség Excelre, ha nem akarsz pénzt fizetni érte.`
      },
      {
        heading: 'Google Meet: videokonferencia, amit nem kell telepíteni',
        content: `A Meet a Google videóhívó alkalmazása, amit nem kell letölteni - a böngészőből is működik. Ingyenesen korlátlan 1:1 hívás, és 60 perces csoportos hívások is elérhetők.

Ha ügyfelekkel, partnerekkel egyeztetsz online, a Meet egy letisztult, megbízható megoldás. Küldj egy linket, a másik fél kattint - és már bent is van a hívásban.`
      },
      {
        heading: 'Google Forms: kérdőív és megrendelőlap percek alatt',
        content: `A Forms az egyik legelfelejtetettebb Google-eszköz - pedig rengeteg vállalkozó tudná hasznosítani.

Néhány perc alatt elkészítheted:
- Ügyfélelégedettségi felmérést
- Megrendelési / érdeklődési űrlapot
- Bejelentkezési lapot eseményre
- Anonim visszajelzési formot

A válaszok automatikusan gyűlnek egy Google Sheets táblázatba - semmi manuális adatbevitel.`
      },
      {
        heading: 'Google Naptár: ne csússz el egyetlen időpontot sem',
        content: `A Google Calendar az egyik legjobb ingyenes naptárapp. Küldhetsz meghívókat, beállíthatsz emlékeztetőket, szinkronizálhatod a telefonodra, és akár nyilvánossá teheted a foglalási naptáradat (például konzultációkra).

Ha időpontfoglalást is szeretnél integrálni, a Calendly (ingyenes verzió) remekül összekapcsolható a Google Naptárral.`
      }
    ],
    cta: { text: 'Megtanulnád a Google eszközöket alaposan?', link: '/google-alapok', label: 'Google Alapok tanfolyam' },
    related: ['hogyan-talaljanak-rad-google-ban', 'google-drive-docs-sheets', 'digitalis-alapok-vállalkozoknak']
  },

  {
    id: 'hogyan-talaljanak-rad-google-ban',
    slug: 'hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok',
    category: 'Google tippek',
    title: 'Hogyan találjanak rád a Google-ban? Helyi SEO alapok kisvállalkozóknak',
    excerpt: 'Ha valakinél helyi vállalkozást keres a Google-ban, és te nem jelensz meg - vevőket veszítesz. Mutatjuk, mit tehetsz egyszerűen és ingyen.',
    readTime: '8 perc',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800',
    seoTitle: 'Hogyan találjanak rád a Google-ban? Helyi SEO alapok | Digitális TudásTér',
    metaDesc: 'Helyi SEO tippek kisvállalkozóknak: Google Cégem profil, vélemények, kulcsszavak és weboldaloptimalizálás - érthetően, lépésről lépésre.',
    intro: 'Valaki beírja a Google-ba: "fodrász Budapest XIII. kerület" vagy "számviteli iroda Győr". A találatok megjelennek. A te neved ott van közöttük? Ha nem, akkor a potenciális vevőid máshova mennek - nem mert jobbak a többiek, hanem mert megtalálhatóak. A helyi SEO ezt a problémát oldja meg.',
    sections: [
      {
        heading: 'Mi az a helyi SEO, és miért fontos?',
        content: `A SEO (Search Engine Optimization) a keresőoptimalizálás - vagyis az a folyamat, amellyel elérjük, hogy a Google megmutassa a weboldalunkat, amikor valaki releváns dolgot keres. A helyi SEO ennek a helyfüggő verziója: az "XY kerületben", "Budapest" vagy "közelemben" típusú keresésekre optimalizál.

Ez különösen fontos, ha fizikai helyszínnel rendelkezel (üzlet, iroda, szalon, étterem) vagy ha főleg egy adott régióból jönnek az ügyfeleid.

A helyi SEO nem rocket science - de tudni kell, hol kell beavatkozni.`
      },
      {
        heading: 'Az első és legfontosabb lépés: Google Business Profile (Cégem profil)',
        content: `A Google Business Profile (korábban Google Cégem) az egyik leghatalmasabb ingyenes marketingeszköz, amit kisvállalkozók alig használnak ki.

**Hogyan működik?** Amikor valaki a cégedre, a nevedre, vagy a szakterületed helyi keresésére keres, a Google a találatok mellett egy kis kártya formájában mutatja meg a vállalkozásodat - névvel, telefonszámmal, nyitvatartással, véleményekkel, képekkel.

**Mit kell tenned?**
1. Menj a business.google.com oldalra
2. Regisztráld a vállalkozásodat (vagy igényeld már meglévőt)
3. Töltsd ki a profilt **teljes részletességgel**: cím, telefonszám, weboldal, nyitvatartás, kategóriák
4. Tölts fel minőségi képeket az irodáról, termékekről, csapatról
5. Gyűjts véleményeket (erről külön szólunk)

Egy jól kitöltött Google Business profil önmagában is drámaian javíthatja a helyi láthatóságot.`
      },
      {
        heading: 'Google-vélemények: az egyik legerősebb bizalomépítő eszköz',
        content: `Az emberek 87%-a elolvassa az online véleményeket vásárlás előtt. A helyi keresési találatoknál a véleményszám és az átlagos értékelés **közvetlen rangsorolási tényező**.

**Hogyan gyűjts véleményeket?**
- Kérd személyesen az ügyfeleitől, miután megkapták a szolgáltatást
- Küldd el a Google Business profilod közvetlen linkjét (a Google-ban megtalálod)
- Tedd ki a linket emailes aláírásodan, weboldalon, Facebookon
- Reagálj minden véleményre - különösen a negatívakra, udvariasan és konstruktívan

5 őszinte vélemény többet ér, mint 100 fizetett - a Google is érzékeli a hitelességet.`
      },
      {
        heading: 'Kulcsszavak a weboldalon: mit keres, aki téged keres?',
        content: `A weboldaladnak tartalmaznia kell azokat a szavakat, amelyekre a célközönséged keres. Ez nem varázslat - csak gondolj bele: mit írnál a Google-ba, ha a saját szolgáltatásodat keresnéd?

Néhány tipp:
- Írd le a város vagy kerület nevét a szolgáltatásod mellé (pl. "fodrász Budapest" a weboldalon)
- Legyen egyértelmű a főoldalon, hogy ki vagy, mit csinálsz, és hol
- Írj blogcikkeket a témáidról - minden cikk egy-egy lehetőség, hogy megtaláljanak
- Használj természetes mondatokat, ne tömd tele a szöveget kulcsszavakkal

A Google egyre okosabb: az érthetőséget és az emberi hangot díjazza, nem a kulcsszóhalmozást.`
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

Ezek mind ingyenesen javíthatóak, és egyenként is érezhető különbséget hoznak.`
      }
    ],
    cta: {
      text: 'Weboldalt szeretnél, ami valóban megtalálható?',
      buttons: [
        { link: '/weboldal-keszites', label: 'Weboldal készítés' },
        { link: '/konzultacio', label: 'Ingyenes konzultáció' },
      ]
    },
    related: ['google-workspace-kezdoknek', 'google-drive-docs-sheets', 'miert-nem-eleg-a-facebook']
  },

  {
    id: 'google-drive-docs-sheets',
    slug: 'google-drive-docs-sheets-digitalis-iroda-a-zsebedben',
    category: 'Google tippek',
    title: 'Google Drive, Docs, Sheets: digitális iroda a zsebedben',
    excerpt: 'Fájlok a felhőben, dokumentumok online, táblázatok mindenhonnan elérhetően - megmutatjuk, hogyan válthatja fel a Google a drága irodai szoftvereket.',
    readTime: '6 perc',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    seoTitle: 'Google Drive, Docs, Sheets: digitális iroda a zsebedben | Digitális TudásTér',
    metaDesc: 'Hogyan csináld a Google Workspace eszközeivel az irodai munkát ingyen? Drive, Docs, Sheets, Meet - praktikus útmutató kezdőknek.',
    intro: 'Nem kell Word-öt vagy Excelt vásárolni. Nem kell pendrive-on hordani a fájlokat. Nem kell aggódni, hogy elveszett a dokumentum. A Google Drive, Docs és Sheets együttese egy teljes irodai rendszert alkot - és mindez ingyenesen elérhető. Megmutatjuk, hogyan szedd össze.',
    sections: [
      {
        heading: 'Google Drive: a felhőalapú tárhely, amit érdemes megszeretni',
        content: `A Drive az alapja mindennek. Gondolj rá úgy, mint a számítógéped "Dokumentumok" mappájára - csak a felhőben van, és mindenről automatikusan biztonsági másolat készül.

**Az ingyenes csomag 15 GB tárhelyet tartalmaz** - ez elég az átlagos kisvállalkozónak fájlok, dokumentumok, képek tárolásához.

**Legjobb praktikák:**
- Hozz létre egységes mappastruktúrát (pl. Évenként > Ügyfelek > Projekt neve)
- Minden ügyfelnek legyen saját megosztott mappája
- A régi fájlokat ne töröld, csak archiválj - szükség lehet rájuk
- Töltsd fel a mobilappon is - így minden fotó automatikusan mentve van`
      },
      {
        heading: 'Google Docs: Word helyett, ingyen',
        content: `A Google Docs szövegszerkesztő, ami a böngészőben fut - nem kell telepíteni, és automatikusan menti a munkádat. Amit benne írasz, azonnal a Drive-on van.

**Mire tökéletes?**
- Ajánlatlevelek, szerződések, ÁSZF
- Blogcikkek, weboldalszövegek
- Meetingfeljegyzések, protokollok
- Ügyfélkommunikáció tervezete

**Különleges funkció: kommentálás és megosztás.** Küldd el a linket a könyvelődnek, partnernek, ügyfélnek - ők kommentálhatnak, szerkeszthetnek, te pedig látod, ki mit módosított. Nincs több "V3_FINAL_VÉGLEGES_TENYLEG.docx" verziókavalkád.`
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

**Tipp:** Ha ismersz alap Excel-képleteket (SZUM, ÁTLAG, HA, KERESÉS), azok mind működnek Sheetsben is. Ha nem ismersz, kérd meg a ChatGPT-t, hogy írjon neked egy képletet - és magyarázza el, mit csinál.`
      },
      {
        heading: 'Együttműködés másokkal: a Google-rendszer igazi ereje',
        content: `A Google Workspace valódi értéke akkor mutatkozik meg, amikor másokkal dolgozol. Akár egy könyvelővel, akár egy asszisztenssel, akár ügyfelekkel - a megosztás és az egyidejű szerkesztés lehetővé teszi, hogy ne kelljen fájlokat küldözgetni.

**Hogyan oszd meg:**
1. Kattints a "Megosztás" gombra a jobb felső sarokban
2. Add meg az email-címet, vagy generálj megosztható linket
3. Válaszd ki a jogosultságot: szerkesztés, kommentálás, vagy csak megtekintés
4. Kész

Semmi email-melléklet, semmi "melyik a legújabb verzió?" - csak egy link, és mindenki ugyanazt a dokumentumot látja.`
      },
      {
        heading: 'Google Meet és Calendar: az irodád naptára és tárgyalója',
        content: `A Drive-on és a dokumentumokon kívül a Workspace tartalmaz egy kiváló videókonferencia-eszközt (Meet) és naptárappot (Calendar).

**Google Meet:** Egy kattintással indíthatsz videóhívást, linket küldhetsz az ügyfélnek, és nincs szükség semmilyen letöltésre. A Calendar-eseményhez automatikusan Meet-linket is generálhatsz.

**Google Calendar:** Szinkronizál a telefonnal, Workspace-eseményeket közvetlenül naptárba tesz, és meghívókat küldhetsz. Ha konzultációkat végzel, érdemes egy publikus naptárat is létrehozni, ahol az ügyfelek maguk foglalhatnak időpontot.`
      }
    ],
    cta: { text: 'Szeretnéd alaposan megtanulni a Google eszközöket?', link: '/google-alapok', label: 'Google Alapok tanfolyam' },
    related: ['google-workspace-kezdoknek', 'hogyan-talaljanak-rad-google-ban', 'digitalis-alapok-vállalkozoknak']
  },

  // ─── CANVA TIPPEK ────────────────────────────────────────────────────
  {
    id: 'canva-kezdoknek',
    slug: 'canva-kezdoknek-hogyan-keszits-profi-grafikat-30-perc-alatt',
    category: 'Canva tippek',
    title: 'Canva kezdőknek: hogyan készíts profi grafikát 30 perc alatt?',
    excerpt: 'Nem kell grafikusnak lenned, hogy professzionálisan nézz ki. A Canva bárki számára elérhetővé tette a szép vizuális kommunikációt - megmutatjuk hogyan.',
    readTime: '6 perc',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    seoTitle: 'Canva kezdőknek: profi grafika 30 perc alatt | Digitális TudásTér',
    metaDesc: 'Hogyan készíts profi grafikát Canvával 30 perc alatt, teljesen kezdőként? Lépésről lépésre bemutatjuk a legfontosabb funkciókat.',
    intro: 'Volt már, hogy megnéztél egy kisvállalkozó social media oldalát, és azt gondoltad: "Ez annyira profi - biztosan grafikusuk van"? Valószínűleg nem. Valószínűleg csak Canvát használnak. Ez a cikk megmutatja, hogyan érhetsz el ugyanilyen eredményt - akár ma este.',
    sections: [
      {
        heading: 'Mi az a Canva, és miért lett ennyire népszerű?',
        content: `A Canva egy online grafikai tervező eszköz, amit 2013-ban alapítottak azzal a céllal, hogy a design mindenki számára elérhetővé váljon. Ma már több mint 170 millió felhasználója van - döntő részük nem grafikus.

Lényege: sablon alapú, drag-and-drop (húzd-és-ejtsd) felületen dolgozhatsz. Nincs szükség Photoshopra, Illustratorra, vagy bármilyen grafikai előismeretre. Csak ki kell választani, ami tetszik, és testreszabni.

Ingyen regisztrálhatsz a canva.com oldalon, és az ingyenes verzióban is rengeteg sablont, fotót és elemet érhetsz el.`
      },
      {
        heading: 'Mire használhatod vállalkozóként?',
        content: `A Canva szinte minden vizuális anyagot le tud gyártani, amire szükséged lehet:

- **Közösségi médiás képek** (Facebook, Instagram, LinkedIn)
- **Stories és Reels borítók**
- **Email fejlécek és szignók**
- **Flyer, szórólap, plakát** (nyomtatáshoz is)
- **Prezentáció** (mint a PowerPoint, de szebb)
- **Weboldalbanner, hero-kép**
- **Logó** (egyszerű, ha nincs még)
- **Meghívó, köszöntőkártya**
- **QR-kód**

Szóval nem csak "social media dizájn" - lényegében a vizuális kommunikációd nagy része elkészíthető benne.`
      },
      {
        heading: 'Első lépések: hogyan indulj el 30 percen belül',
        content: `**1. Regisztrálj** a canva.com oldalon (ingyenes, csak email kell)

**2. Válassz formátumot:** Kattints a "Tervezés létrehozása" gombra, és keresd meg a célformátumot. Például: "Instagram-poszt", "Facebook-borítókép", "A4 szórólap" - a Canva automatikusan beállítja a méreteket.

**3. Válassz sablont:** Ne kezdj üres lappal! Böngészd a sablonokat, és válassz egyet, ami közel áll ahhoz, amit szeretnél. Ezután mindent megváltoztathatsz.

**4. Cseréld le a szövegeket:** Duplán kattints bármilyen szövegre, és írd felül a sajátoddal.

**5. Cseréld le a képeket:** Ha van a sablonban egy kép, amire nem kell, kattints rá és töröld. Töltsd fel a saját képedet (baloldalt a "Feltöltések" menüben) vagy keress a Canva ingyenes képei között.

**6. Szín és betűtípus:** Állítsd be a márkacolored - ha van -, és maradj következetes. A sablonban szereplő színek és betűk általában már harmonizálnak.

**7. Letöltés:** Kattints a "Megosztás" > "Letöltés" gombra. PNG formátum webre, PDF nyomtatáshoz.`
      },
      {
        heading: 'A leggyakoribb hibák, amiket kerülj el',
        content: `**Túl sok betűtípus:** Használj max. 2-3 különböző betűtípust egy designban. Ennél több kaotikus hatást kelt.

**Zsúfolt dizájn:** A "fehér tér" (üres terület) nem hiba - hanem design eszköz. A legjobb Canva tervek nem zsúfoltak.

**Nem olvasható szöveg:** Ha szöveg van egy képen, győződj meg, hogy elegendő kontraszt van a háttérrel (sötét háttérre világos szöveg, vagy fordítva).

**Nem következetes márkakommunikáció:** Ha már kialakítottad a "márkaszíneidet" és betűtípusaidat, tartsd magad hozzájuk minden anyagban.`
      },
      {
        heading: 'Canva ingyenes vs. Pro: mit érdemes tudni?',
        content: `Az ingyenes Canva önmagában is hatalmas - de a Pro verzió ($13/hó) ad néhány extra lehetőséget:

- Háttér eltávolítása (nagyon hasznos termékfotóknál)
- Magic Resize (egy design átméretezése más formátumokra)
- Több premium sablon és elem
- Brand Kit (márkaidentitás elmentése)
- Korlátlan tárterület

Ha hetente több anyagot készítesz, a Pro megéri. Ha csak havonta egyszer, az ingyenes verzió bőven elég.`
      }
    ],
    cta: { text: 'Megtanulnád a Canvát alaposan?', link: '/canva', label: 'Canva tanfolyam' },
    related: ['canva-pro-vs-free', '7-canva-tipp', 'digitalis-alapok-vállalkozoknak']
  },

  {
    id: 'canva-pro-vs-free',
    slug: 'canva-pro-vs-free-megeri-a-valtas',
    category: 'Canva tippek',
    title: 'Canva Pro vs. Free: megéri a váltás?',
    excerpt: 'Az ingyenes Canva elég, vagy érdemes Pro-ra váltani? Összehasonlítjuk a valóban fontos különbségeket egy kis vállalkozás szemszögéből.',
    readTime: '5 perc',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800',
    seoTitle: 'Canva Pro vs Free: megéri a váltás? | Digitális TudásTér',
    metaDesc: 'Canva ingyenes verzió vs. Pro: mik a valódi különbségek, mikor éri meg váltani, és mire figyelj a döntésnél? Kisvállalkozói szemmel.',
    intro: 'Megnyitod a Canvát, csinálsz egy szép designt - aztán eljön a pillanat, amikor megjelenik az ajánlat: "Váltson Canva Pro-ra". De megéri? Mire kell a Pro, és mire nem? Ez a cikk segít dönteni.',
    sections: [
      {
        heading: 'Mit tartalmaz az ingyenes Canva?',
        content: `Az ingyenes csomag meglepően gazdag. Tartalmaz:

- Több ezer ingyenes sablont
- Több mint 1 millió ingyenes fotót, ikont, elemet
- 5 GB tárhelyet
- Korlátlan számú designt
- Csapatmunkát (3 főig)
- Alapvető animációkat
- PDF, PNG, JPG letöltést

A legtöbb kezdő és kisebb igényű vállalkozó az ingyenes verzióval is teljesen megoldhatja a vizuális kommunikációját. Nem kell azonnal fizetős csomagra váltani.`
      },
      {
        heading: 'Mit ad hozzá a Canva Pro?',
        content: `A Pro főbb előnyei:

**Háttér eltávolítás** - az egyik leggyakrabban használt funkció. Feltöltöd a képet, egy kattintással eltűnik a háttér. Kiváló termékfotóknál, profilfotóknál.

**Magic Resize** - egy designt más méretekre lehet átalakítani egy kattintással. Ha csinálsz egy Instagram-posztot, az egyből elkészül Facebook-borítónak, Stories méretnek, LinkedIn-posztnak is.

**Brand Kit** - elmented a márkacolored, betűtípusaidat, logódat. Minden új tervnél automatikusan elérhetők, nem kell keresgélni.

**100+ millió prémium sablon és elem** - az ingyenesen elérhető tartalom sokszorosát éred el.

**1 TB tárhely** - bőven elég a legtöbb vállalkozónak.

**Ütemező szociális médiára** - közvetlenül a Canvából betempozhatsz Facebook, Instagram, Twitter posztokat.`
      },
      {
        heading: 'Mikor éri meg a Pro váltás?',
        content: `**Válts Pro-ra, ha:**
- Hetente több vizuális anyagot készítesz (posztok, story-k, hirdetések)
- Termékeknél fontos a háttér eltávolítás
- Van kialakult márkaidentitásod, amit következetesen szeretnél alkalmazni
- Több különböző formátumba kell ugyanaz a design
- Grafikus helyett magad kezeled a vizuális kommunikációt

**Maradj ingyenesnél, ha:**
- Havonta csak pár designt készítesz
- Még kísérletezési fázisban vagy
- Nincs konkrét üzleti igény, ami a Pro funkciókat kívánja meg

Az ár jelenleg kb. 5.500 Ft/hó - amit havi rendszeres designmunka esetén könnyen megtérülhet.`
      },
      {
        heading: 'Próbáld ki ingyen: a 30 napos Pro trial',
        content: `A Canva 30 napos ingyenes próbaidőszakot ad a Pro csomaghoz - bankkártya is kell hozzá, de az első hónapban nem vonnak le semmit.

Javasolt stratégia: aktiváld a trialt, egy hónapon át használd intenzíven (különösen a háttér-eltávolítást és a Brand Kitet), és a végén döntsd el, megéri-e.

Ha nem akarod Pro-ra váltani, ne felejtsd el visszavonni a próbaidő előtt.`
      },
      {
        heading: 'Canva for Education és Canva for Nonprofits',
        content: `Ha oktatásban vagy nonprofit szektorban dolgozol, a Canva Pro elérhető **teljesen ingyen** a Canva for Education és Canva for Nonprofits program keretein belül. Érdemes ellenőrizni, hogy jogosult vagy-e.`
      },
      {
        heading: 'Összefoglalás: melyiket válaszd?',
        content: `Az ingyenes Canva **kiváló kiindulópont** és sokan hosszú évekig csak ezt használják. A Pro akkor éri meg, ha a vizuális kommunikáció rendszeres és komoly részét teszi ki a munkádnak.

A döntés nem életbevágó - bármikor válthatsz, és le is iratkozhatsz. Kezdj ingyenesen, és ha valamelyik Pro-funkciót hiányolod, akkor válts.`
      }
    ],
    cta: { text: 'Megtanulnád a Canvát profi szinten?', link: '/canva', label: 'Canva tanfolyam' },
    related: ['canva-kezdoknek', '7-canva-tipp', 'digitalis-alapok-vállalkozoknak']
  },

  {
    id: '7-canva-tipp',
    slug: '7-canva-tipp-amitol-azonnal-profizabb-lesz-a-kommunikaciod',
    category: 'Canva tippek',
    title: '7 Canva tipp, amitől azonnal profizabb lesz a kommunikációd',
    excerpt: 'Apró dizájn trükkök, amiket a profik tudnak - és te is megtanulhatsz 10 perc alatt. Ezekkel azonnal más szintre lép a vizuális megjelenésed.',
    readTime: '5 perc',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800',
    seoTitle: '7 Canva tipp a profizabb kommunikációért | Digitális TudásTér',
    metaDesc: '7 egyszerű Canva tipp kezdőknek és haladóknak: szín, betűtípus, rács, fehér tér, márkakonsistencia - így lesz igazán profi a megjelenésed.',
    intro: 'A Canvát megnyitni könnyű. A belőle kijövő design profivá tenni - már kicsit más. De nem kell grafikusnak lenned: van néhány alapszabály, amit ha alkalmazol, az eredményed azonnal más szintre lép. Mutatjuk a 7 legfontosabbat.',
    sections: [
      {
        heading: '1. Ragaszkodj 2-3 márkaszínhez',
        content: `A legtöbb amatőr design azért néz ki amatőrnek, mert túl sok szín van benne. A megoldás: válassz 2-3 alapszínt, és mindent ezekből rakj össze.

Ha van logód, vedd ki belőle a fő színeket (a Canva megmutatja a hexkódot). Ha nincs, válassz egy alap- és egy kiegészítő színt, plusz egy semlegeset (fehér, krém, szürkésbeige).

**Pro tipp:** Canva Pro esetén a Brand Kitbe elmented ezeket, és minden designban egy kattintással elérhetők. Free verzióban egy "Márkaszínek" mappát csinálhatsz, és abból másolod a kódokat.`
      },
      {
        heading: '2. Ne használj 3-nál több betűtípust',
        content: `Ha egy oldalon 5 különböző betűtípus van, az nemcsak zajos, hanem bizalmatlanságot kelt. A profi design általában 1-2 betűtípust használ: egy a címnek, egy a szövegtörzsnek.

A Canvában ez könnyű: keresd azokat a betűtípus-párokat, amelyeket a platform maga is ajánl (a "Brand" menüben láthatod a kombinációkat).

Klasszikus biztos pár: egy serif (talpas) cím + sans-serif (talpas nélküli) szövegtörzs - pl. Playfair Display + Lato.`
      },
      {
        heading: '3. Hagyd lélegezni a designt: fehér tér = elegancia',
        content: `A legtöbben "kitölteni" akarják az üres területeket. Pedig a profi dizájn szándékosan hagy szabad teret - ez teszi légiesebbé, olvashatóbbá és modernebbé.

Ha zsúfoltnak tűnik a design, ne add hozzá a következő elemet - hanem **vedd el** egyet. Inkább kevesebb, de levegős.

Praktikusan: növeld a margót, adj több sortávolságot, ne tömj mindent egy oldalra.`
      },
      {
        heading: '4. Használj Canva-grideket az elrendezéshez',
        content: `A Canvában van egy "Elrendezések" funkció, ami automatikusan rendezi el a tartalmakat arányosan. Ha nem tudod, hova rakj valamit - próbáld ki.

Emellett a "Vonzó" (snap) funkció automatikusan igazítja az elemeket egymáshoz és a középvonalhoz. Soha ne rendezz kézzel "szemre" - hagyd, hogy a Canva segítsen a precizitásban.`
      },
      {
        heading: '5. Fotóid minősége meghatározza a designod szintjét',
        content: `Egy csúnya vagy sötét fotó egy jó sablonban is rossz designt eredményez. Invesztálj minőségi képekbe.

**Ingyenes lehetőségek:**
- Canva saját fotókönyvtára (Free és Pro is)
- Unsplash.com – teljesen ingyenes, profi minőségű fotók
- Pexels.com – szintén ingyenes

A legjobb vállalkozói fotók pedig: saját, jó megvilágításban készült képek. Egy telefon és természetes fény sokszor többet ér, mint egy régi stock fotó.`
      },
      {
        heading: '6. Tartsd következetesen a formátumot minden anyagban',
        content: `Ha a Facebook-posztjaidban más stílus van, mint a szórólapjaidon, az üzenet elvész a vizuális káoszban. A márkafelismerés 80%-ban vizuális - az emberek a stílusodról ismernek meg, nem a logódról.

Hozz létre egy "Design alap" mappát a Canvában, ahol elmented a leggyakoribb sablonokat - és ezeket másolod, nem újat csinálsz.`
      },
      {
        heading: '7. Az animáció és a video: egy egyszerű lépés a nagyobb figyelem felé',
        content: `A statikus képek figyelmét felhívja az animáció. A Canvában bármelyik designt animálhatod - egy kattintással az egész design "bemozdul".

Ez különösen hasznos Instagram Storieshoz, Reelshez, LinkedIn-hez - ahol a mozgó tartalom lényegesen több megjelenítést kap, mint a statikus.

Az animáló funkcióhoz nem kell Pro - az alap animációk ingyenesek.`
      }
    ],
    cta: { text: 'Tanulj meg profi Canva designokat készíteni!', link: '/canva', label: 'Canva tanfolyam' },
    related: ['canva-kezdoknek', 'canva-pro-vs-free', 'miert-nem-eleg-a-facebook']
  },

  // ─── WEBOLDAL ÉS WEBSHOP ─────────────────────────────────────────────
  {
    id: 'weboldal-vagy-webshop',
    slug: 'weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded',
    category: 'Weboldal és webshop',
    title: 'Weboldal vagy webshop? Melyiket válaszd, ha most kezded?',
    excerpt: 'A két fogalom sokszor összekeveredik, és nem mindegy, melyiket választod. Segítünk eldönteni, mi illik a vállalkozásodhoz - józanul, hype nélkül.',
    readTime: '6 perc',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    seoTitle: 'Weboldal vagy webshop? Melyiket válaszd? | Digitális TudásTér',
    metaDesc: 'Mi a különbség a weboldal és a webshop között? Melyiket érdemes választani különböző üzleti modellekhez? Érthető útmutató vállalkozóknak.',
    intro: 'Sokan összemossák a két fogalmat. "Kéne valami az interneten" - de vajon weboldal kell? Vagy webshop? A döntés nem is olyan egyszerű, mint amilyennek tűnik, mert a rossz irányba indulás időt és pénzt pazarol. Segítünk kiigazodni.',
    sections: [
      {
        heading: 'Mi a különbség a weboldal és a webshop között?',
        content: `**Weboldal (bemutatkozó weboldal):** Online névjegykártya és üzleti bemutató. Bemutatja, ki vagy, mit csinálsz, hogyan lehet elérni, és hogyan lehet veled dolgozni. Nincs benne kosár, fizetési lehetőség, termékadatbázis.

**Webshop (e-commerce oldal):** Online bolt. Termékeket listáz, árakat mutat, kosárba lehet rakni, és fizetni is lehet. Integrált rendeléskezeléssel, számlázással, szállítási lehetőségekkel.

A kettő nem egymást kizáró - de alapvetően más igényt szolgál ki, és mást is kell tudnia.`
      },
      {
        heading: 'Neked melyik kell?',
        content: `**Weboldalra van szükséged, ha:**
- Szolgáltatást nyújtasz (fodrász, coach, tanácsadó, ügyvéd, oktató, ingatlanközvetítő)
- Az ügyfelek először tájékozódni, majd elérni szeretnének
- A vásárlás folyamata személyes kapcsolatfelvétellel indul
- Portfóliót szeretnél mutatni
- Helyi vállalkozás vagy, ahol az emberek idejönnek vagy te mész hozzájuk

**Webshopra van szükséged, ha:**
- Fizikai terméket árulsz
- Digitális terméket (e-book, kurzus, sablon) árulsz
- Az ügyfelek önkiszolgáló módon szeretnének vásárolni
- Több termékből, katalógusból áll a kínálatod
- Automatikus rendeléskezelést szeretnél

Kérdezd meg magadtól: "Fog-e az ügyfél kosárba rakni és fizetni nélkülem?" Ha igen, webshop kell. Ha nem, weboldal elég.`
      },
      {
        heading: 'A hibrid megközelítés: weboldal + egyszerű fizetési lehetőség',
        content: `Nem kell mindent egyszerre. Ha nem tervezel nagy termékkatalógust, de esetenként el szeretnél adni valamit (pl. egy konzultációs időpontot, egy digitális anyagot), nem szükséges teljes webshopot indítani.

Egy bemutatkozó weboldalhoz hozzáadhatod:
- Stripe payment linket (egyszeri fizetés adott összegért)
- Calendly foglalást integráció
- Gumroad vagy Payhip digitális termékértékesítőt

Ezek olcsóbbak és egyszerűbbek, mint egy teljes webshop - és sokszor éppen elégek.`
      },
      {
        heading: 'Mennyibe kerül, és mennyi időt vesz igénybe?',
        content: `**Bemutatkozó weboldal:** 80.000 – 250.000 Ft között, 1-4 hét alatt elkészül (professzionális kivitelezéssel). A tartalom és a képek megléte esetén gyorsabb.

**Webshop:** 150.000 – 500.000+ Ft, 3-8 hét (az alapitól a komplexig). A bonyolultság és a termékszám meghatározza.

**Önállóan, builder eszközzel:** Wix, Webflow, Shopify, UNAS - ezekkel magad is megcsinálhatod, ha van időd és kedved tanulni. A platform díja havi 3.000 – 15.000 Ft körül van.`
      },
      {
        heading: 'Mire figyelj a döntésnél?',
        content: `1. **Ne vásárolj felesleges funkciókat.** Ha most kezded, egy egyszerű, jól megírt weboldal értékesebb, mint egy hiányosan feltöltött webshop.

2. **A sebesség és a mobil megjelenés kritikus.** A Google és a felhasználók egyaránt elvárják.

3. **Gondolj az üzemeltetésre.** Ki fogja frissíteni a tartalmat? Ki kezeli a rendeléseket? Ki módosít, ha változik az ár?

4. **Kezdj kicsiben, fejleszd fokozatosan.** Jobb ma egy jó 5 oldalas weboldal, mint fél év múlva egy "majd kész lesz" komplex webshop.`
      }
    ],
    cta: { text: 'Weboldalad vagy webshopodat elkészíteném - kérdezz bátran!', link: '/weboldal-keszites', label: 'Weboldal készítés' },
    related: ['miert-nem-eleg-a-facebook', 'webshop-inditas-lepesrol-lepesre', 'digitalis-alapok-vállalkozoknak']
  },

  {
    id: 'miert-nem-eleg-a-facebook',
    slug: 'miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga',
    category: 'Weboldal és webshop',
    title: 'Miért nem elég a Facebook-oldal? A saját weboldal fontossága',
    excerpt: '"Nekem van Facebookom, nem kell weboldal." Ez a gondolkodás veszélyes - és megmutatjuk, miért bizonytalanítja el a vállalkozásodat hosszú távon.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
    seoTitle: 'Miért nem elég a Facebook? A saját weboldal fontossága | Digitális TudásTér',
    metaDesc: 'Miért nem elég egy Facebook-oldal a vállalkozásodhoz? Mi az, amit csak egy saját weboldal tud nyújtani? Őszinte, józan szemlélet kisvállalkozóknak.',
    intro: 'Rengeteg kis vállalkozás ma is csak Facebook-oldalon van jelen. "Miért kéne weboldal, ha van Facebook-om?" - ez az egyik legelterjedtebb kérdés. A válasz nem az, amit gondolnál: nem arról van szó, hogy a Facebook rossz. Hanem arról, hogy **te nem irányítod**.', 
    sections: [
      {
        heading: 'A Facebook-oldal Zuckerberg háza - a te webhelyed a tied',
        content: `Ez az egyik legfontosabb metafora, amit meg kell értened: a Facebook-oldalad nem a tiéd. Te egy ingyenes bérlő vagy egy más tulajdonában lévő ingatlanban.

A Facebook bármikor megváltoztathatja az algoritmusát - és a posztjaidat 2% helyett 0,1% fogja látni. Megtörtént, és meg fog történni. A Facebook korlátozhatja, felfüggesztheti, törölheti az oldaladat - akár figyelmeztetés nélkül. Megtörtént ez is.

A saját weboldaladon te szabod meg a szabályokat. Te döntöd el, mit mutatsz, hogyan mutatod, mikor és kinek.`
      },
      {
        heading: 'A Google nem a Facebookon keres',
        content: `Ha valaki beírja a Google-ba: "fodrász Budapest", az első találatok weboldalak lesznek - nem Facebook-oldalak. A Facebook nem indexelt a Google-ban úgy, mint egy weboldal. Azaz: ha csak Facebook-on vagy, a Google-keresések nagy részéből kimaradsz.

A weboldal az SEO alapja - minden tartalom, amit ráteszel, egy potenciális Google-találat.`
      },
      {
        heading: 'A hitelesség és a professzionalizmus kérdése',
        content: `Az emberek ítélnek. Egy kisebb-nagyobb vásárlás előtt sokan megnézik a weboldalt - és ha nincs, az kérdéseket vet fel: "Ez egy komoly vállalkozás?"

Egy saját weboldal - még ha egyszerű is - azt sugallja: befektettem az online jelenlétbe, komolyan veszem a vállalkozásomat, nem fogok eltűnni holnap. Ez bizalmat épít anélkül, hogy kimondanád.`
      },
      {
        heading: 'Amit a weboldal tud, a Facebook nem',
        content: `**Email-lista gyűjtése:** A weboldalon elhelyezett feliratkozási ürlap az egyik legjobb marketingeszköz. Az email-lista a tiéd - nem egy platform algoritmusának kiszolgáltatva.

**Konverzió optimalizálás:** A weboldalon pontosan azt mutatod, amit akarsz, abban a sorrendben, ahogy stratégiailag legjobb. A Facebook feedben ez nem irányítható.

**Részletes bemutató:** Egy weboldal oldalanként több ezernyi karaktert képes közvetíteni. A Facebook-posztokat az emberek ritkán olvassák végig.

**Saját analitika:** A Google Analytics-szel pontosan látod, ki, honnan, mit néz meg. A Facebook statisztikák korlátozottak és saját rendszerükön belül maradnak.`
      },
      {
        heading: 'Mit tegyek, ha most nincs weboldalam?',
        content: `Ne ess pánikba - de tegyél egy lépést. Nem kell azonnal 500.000 Ft-os weboldal. Egy egyszerű, jól megírt, 4-5 oldalas weboldal sokszor elegendő a kezdeti alaphoz.

A lényeg:
- Legyen rajta a neve és a leírása annak, amit csinálsz
- Legyen elérhetőség és kapcsolatfelvételi lehetőség
- Mutasd be magad és a munkáidat
- Legyen mobilbarát és gyors

Ez megvalósítható 60.000 – 150.000 Ft között, és alapjait teremti meg a további fejlesztésnek.`
      }
    ],
    cta: {
      text: 'Weboldalt szeretnél készíteni?',
      buttons: [
        { link: '/weboldal-keszites', label: 'Weboldal készítés' },
        { link: '/webshop-keszites', label: 'Webshop készítés' },
      ]
    },
    related: ['weboldal-vagy-webshop', 'webshop-inditas-lepesrol-lepesre', 'hogyan-talaljanak-rad-google-ban']
  },

  {
    id: 'webshop-inditas-lepesrol-lepesre',
    slug: 'webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen',
    category: 'Weboldal és webshop',
    title: 'Webshop indítása lépésről lépésre: mire figyelj az elején?',
    excerpt: 'Webshopot nyitni nem rakétatudomány - de rengeteg vállalkozó esik ugyanazokba a csapdákba az elején. Mutatjuk, hogyan kerüld el ezeket.',
    readTime: '8 perc',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    seoTitle: 'Webshop indítása lépésről lépésre | Digitális TudásTér',
    metaDesc: 'Webshop nyitása előtt mire figyelj? Platformválasztás, termékoldalak, fizetési módok, szállítás, jogi keretek - összefoglalva kezdőknek.',
    intro: 'Szeretnél webshopot indítani, de nem tudod, hol kezd el? Rengeteg kérdés merül fel: melyik platform, hogyan nézzen ki, hogyan fizessen az ügyfél, mi a helyzet a számlázással, az ÁSZF-fel? Ez a cikk az elején elkövetett leggyakoribb hibákat veszi végig, és megmutatja az egyenes utat.',
    sections: [
      {
        heading: 'Az első döntés: melyik platformon legyen a webshop?',
        content: `**Magyar platformok (UNAS, Shoprenter):**
A UNAS és Shoprenter kifejezetten magyar vállalkozóknak tervezett, jól dokumentált, jogi szempontból is adaptált platformok. Az ÁSZF-sablonok, a NAV-integráció, a hazai szállítók (GLS, Foxpost) mind beépítve vannak. Havi díj: kb. 5.000-15.000 Ft.

**Shopify:**
Globálisan a legnépszerűbb webshop-platform. Rugalmas, szép - de a magyar adó- és jogi elvárásokhoz extra bővítmények kellenek. Angol felületen érhető el elsősorban. Havi díj: $29-$79.

**WooCommerce (WordPress-en):**
Ingyenes, de WordPress-alapú - tehát technikaibb felállítás. Ha van már WordPress-weboldalad, könnyen hozzáadható. Hosting díja is van.

**Mikor melyik?** Magyar kisvállalkozóknak általában az UNAS vagy Shoprenter a legjobb befutó az egyszerűség és a helyi megoldások miatt.`
      },
      {
        heading: 'A termékoldalak: itt vész el a legtöbb eladás',
        content: `A legtöbb kezdő webshop leggyengébb pontja a termékoldalak. Sokan gyorsan feltöltik a termékeket - de a rossz minőségű leírások és képek miatt az emberek nem vásárolnak.

**Jó termékoldal tartalmaz:**
- Részletes, előnyöket hangsúlyozó leírást (nem csak technikai adatokat)
- Több minőségi képet (termék, részletek, használat közben)
- Árat és rendelkezésre állást
- Méreteket, anyagot, szállítási információt
- Véleményeket (ha vannak)
- Egyértelmű "Kosárba" gombot

Az a termékoldal nyeri a vásárlást, amelyik a legtöbb kérdésre válaszol, mielőtt az ügyfélnek kérdeznie kellene.`
      },
      {
        heading: 'Fizetési módok és szállítás: amit mindenképp beállíts',
        content: `A magyar online vásárlók leggyakrabban használt fizetési módok:
- Bankkártyás online fizetés (Barion, Stripe, SimplePay)
- Utánvét (sokan még mindig ezt preferálják)
- Banki átutalás (kisebb bolt esetén)

A szállítónál a magyar piacon a GLS, Foxpost, DPD, DHL, Magyar Posta a legelterjedtebb. Az UNAS és Shoprenter ezekhez direkt integrációval rendelkezik.

**Figyelem:** Ha utánvétes szállítást kínálsz, számolj a visszaküldések magasabb arányával - ez a modell több adminisztrációt igényel.`
      },
      {
        heading: 'Jogi keretek: ÁSZF, elállási jog, GDPR',
        content: `Ez az, amit legtöbben halogatnak - és ami komoly jogi kockázatot jelent, ha hiányzik.

**Kötelező elemek egy webshopnál:**
- ÁSZF (Általános Szerződési Feltételek) - az UNAS/Shoprenter sablon jó alap, de jogi átvilágítás ajánlott
- Elállási tájékoztató - 14 napos visszaküldési jog fogyasztóknál
- Adatkezelési tájékoztató (GDPR) - mit tárolsz, miért, meddig
- Cookie-tájékoztató
- Impresszum (cégadatok az oldalon)

Ezek elmulasztása nemcsak bírságot, hanem bizalomvesztést is okozhat.`
      },
      {
        heading: 'Az első 3 hónap: mi a legfontosabb?',
        content: `Webshopot elindítani viszonylag egyszerű. A forgalmat megteremteni - az a valódi munka.

Az első időszakban:
- Optimalizáld a termékoldalakat
- Hozz létre Google Business profilt (ha helyi is van a bolt)
- Kezdj el tartalmat gyártani a blogra vagy social médiára
- Kérj véleményeket az első vásárlóktól
- Figyelj a visszajelzésekre, és gyorsan javíts

A forgalom nem jön automatikusan - a webshop csak az infrastruktúra. A vevőszerzés külön munkát és stratégiát igényel.`
      }
    ],
    cta: {
      text: 'Webshopot szeretnél indítani?',
      buttons: [
        { link: '/webshop-keszites', label: 'Webshop készítés' },
        { link: '/konzultacio', label: 'Kérdezz előbb' },
      ]
    },
    related: ['weboldal-vagy-webshop', 'miert-nem-eleg-a-facebook', 'a-10-legjobb-ingyenes-digitalis-eszkoz']
  },

  // ─── DIGITÁLIS ALAPOK ────────────────────────────────────────────────
  {
    id: 'digitalis-alapok-vállalkozoknak',
    slug: 'digitalis-alapok-vállalkozoknak-hol-kezd-el-ha-mindentol-felsz',
    category: 'Digitális alapok',
    title: 'Digitális alapok vállalkozóknak: hol kezdd el, ha mindentől félsz?',
    excerpt: 'A digitális átállás ijesztőnek tűnhet, ha nem tudod, hol kezdd. Mutatjuk az egyenes utat - sorban, pánikmentesen, lépésről lépésre.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
    seoTitle: 'Digitális alapok vállalkozóknak: hol kezdj el? | Digitális TudásTér',
    metaDesc: 'Ha nem tudod, hol kezd a digitális fejlődést vállalkozóként, ez a cikk megmutatja: lépések, eszközök, sorrend - kezdőbarát útmutató.',
    intro: 'Van egy érzés, amelyet sok kisvállalkozó ismer: látod, hogy a világ digitalizálódik körülötted, hallod, hogy mások "már AI-t használnak", "webshopjuk van", "automatizáltak mindent" - és közben te még azon gondolkodsz, hol is kezdd el. Ez a cikk ennek az érzésnek szól.',
    sections: [
      {
        heading: 'Miért érzed magad lemaradottnak - és miért nem vagy az?',
        content: `Az "én lemaradtam a digitálisban" érzés szinte mindenkinél megvan - bármilyen szinten is áll. Mert a digitális világ folyamatosan változik, és nem lehet "befejezni a tanulást".

De van egy fontos különbség: lemaradottnak lenni és lemaradva indulni. Te most elindulsz. Ez a lényeg.

A másik tévhit: "akinek nincs digitális végzettsége, az ezt sosem fogja érteni." Hazugság. A legtöbb digitális eszközt hétköznapi embereknek találták ki. Az AI, a Google Drive, a Canva mind arra törekszik, hogy 10 perc alatt elsajátítható legyen - még akkor is, ha korábban sosem foglalkoztál velük.`
      },
      {
        heading: '1. lépés: Rendezett digitális jelenlét',
        content: `Az alap: ha valaki keres téged online, megtalál-e könnyen?

**Csináld meg:**
- Google Business profil (ha helyi vállalkozó vagy)
- Egyszerű bemutatkozó weboldal (ha még nincs)
- Friss és rendezett Facebook/Instagram profil (ha releváns)

Ez az "online névjegykártya" - és ha ez nincs meg, minden más marketing hatásfoka csökkent.`
      },
      {
        heading: '2. lépés: Szervezett digitális munkakörnyezet',
        content: `Mielőtt eszközöket tanulnál, szervezd meg a digitális élettered:

- **Google Drive vagy OneDrive:** Minden fájl egy helyen, felhőben
- **Gmail és naptár szinkronizálva:** Levelezés + időpontok egy rendszerben
- **Jelszókezelő:** LastPass vagy Bitwarden - biztonságos, rendezett jelszavak

Ha ezek megvannak, a "nem találom a fájlt", "elfelejtettem a jelszót", "elveszett a pendrive" problémák megszűnnek.`
      },
      {
        heading: '3. lépés: Egy marketing eszköz, amelyet igazán megismersz',
        content: `Ne próbálj egyszerre mindent tanulni. Válassz egyet:

- **Canva** - ha a vizuális kommunikáció fejlesztése a prioritás
- **Facebook Business Manager** - ha a hirdetések érdeklik
- **Mailchimp/Brevo** - ha email-marketinget szeretnél

Ismerj meg egy eszközt alaposan, mielőtt a következőre ugrasz. A "féltucat eszköz, amelyek egyikét sem tudom rendesen" nem vezet eredményre.`
      },
      {
        heading: '4. lépés: Alapszintű AI ismeretek',
        content: `Nem kell programozni tanulni. De a ChatGPT alapszintű használata ma már olyan, mint tudni emailt küldeni: ha nem tudod, hátrányba kerülsz.

Szánj rá 2 órát: regisztrálj a chat.openai.com-on, kísérletezz, írj egy posztot, egy ajánlatlevelet, egy FAQ-t. Lesz "aha" pillanat - és utána nem visszaút.`
      },
      {
        heading: 'Miért ne rohanjon senki?',
        content: `A digitális fejlesztés maraton, nem sprint. Aki egyszerre 10 eszközt próbál megtanulni, az általában mindet félúton hagyja.

A leghatékonyabb módszer:
1. Egy eszköz, alaposan megértve
2. Napi/heti rendszeres használat (nem csak "kipróbálom")
3. Aztán a következő eszköz

3 hónap alatt szinte bárki elsajátíthatja az alapokat - ha nem kap pánikot és nem akar mindent egyszerre.`
      }
    ],
    cta: { text: 'Szeretnél digitális alapokat tanulni szakemberrel?', link: '/szamitogepes-alapok', label: 'Számítógépes alapok tanfolyam' },
    related: ['jelszovezetes-biztonsag', 'okostelefon-uzleti-eszkoznek', 'a-10-legjobb-ingyenes-digitalis-eszkoz']
  },

  {
    id: 'jelszovezetes-biztonsag',
    slug: 'jelszovezetes-biztonsag-adatmentes-amit-minden-vállalkozonak-tudnia-kell',
    category: 'Digitális alapok',
    title: 'Jelszókezelés, biztonság, adatmentés: amit minden vállalkozónak tudnia kell',
    excerpt: 'A digitális biztonság nem csak nagy cégeknek fontos. Egy feltört email vagy elveszett fájl napokra megbéníthatja a vállalkozásodat - megelőzés itt.',
    readTime: '6 perc',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
    seoTitle: 'Jelszókezelés és digitális biztonság kisvállalkozóknak | Digitális TudásTér',
    metaDesc: 'Hogyan védd meg a vállalkozásod online? Jelszókezelés, kétfaktoros hitelesítés, adatmentés, biztonságos eszközhasználat - kezdőknek elmagyarázva.',
    intro: 'Hallottál már arról, hogy valakinek feltörték a Gmail-fiókját, és elveszítette az összes üzleti emailjét? Vagy hogy elveszett a laptop, és vele együtt az elmúlt 2 év munkája? Ezek nem ritka, csupán informatikai filmekben látható esetek. Ezek minden nap megtörténnek - és nagyrészt megelőzhetők lennének.',
    sections: [
      {
        heading: 'A jelszók titka: miért nem "Macska123"?',
        content: `A leggyakrabban feltört jelszók közé tartoznak: "123456", a háziállat neve + születési év, a "Jelszó" szó valamilyen variációja, és a dátumok.

Ezeket a feltörő programok percek alatt kitalálják - automatikusan, tömegesen.

**Jó jelszó kritériumai:**
- Legalább 12 karakter
- Tartalmaz nagybetűt, kisbetűt, számot és speciális karaktert
- Nem tartalmaz valódi szót, nevet, dátumot
- Minden fióknál más jelszó

Tudom, mit gondolsz: "Ezt nem tudom megjegyezni." Nem kell. Ezért van a jelszókezelő.`
      },
      {
        heading: 'Jelszókezelő: az egyik legjobb befektetés a digitális biztonságba',
        content: `A jelszókezelő egy alkalmazás, amely biztonságosan tárolja az összes jelszavadat - te csak egy mesterjelszót kell megjegyezz. Az összes többi automatikusan kitöltődik.

**Ajánlott jelszókezelők:**
- **Bitwarden** - ingyenes, nyílt forráskódú, megbízható
- **1Password** - fizetős, de nagyon felhasználóbarát
- **Google Password Manager** - ha mindent Google-ban csinálsz, beépített opció

A jelszókezelő telepítése 15 perc - az általa nyújtott biztonság felbecsülhetetlen.`
      },
      {
        heading: 'Kétfaktoros hitelesítés: a második zárvonal',
        content: `A kétfaktoros hitelesítés (2FA) azt jelenti, hogy jelszó mellett egy második azonosítást is kér a rendszer - általában egy SMS-kódot vagy egy hitelesítőalkalmazás által generált számot.

Még ha valaki meg is szerzi a jelszavadat, a 2FA nélkül nem tud belépni.

**Hogyan kapcsold be:**
- Gmail: Fiók beállítások > Biztonság > Kétlépéses azonosítás
- Facebook: Beállítások > Biztonság és bejelentkezés > Kétfaktoros hitelesítés
- Instagram, LinkedIn, webshop-admin - mind hasonlóan

Ez a leghatékonyabb és ingyenes védelmi intézkedés, amit ma megtehetsz.`
      },
      {
        heading: 'Adatmentés: a backup, amit sosem fog hiányolni, amíg nem hiányzik',
        content: `Az adatvesztés okai: elveszett/ellopott eszköz, meghibásodott merevlemez, véletlen törlés, zsarolóvírus.

**3-2-1 szabály:** Legyen 3 másolatod, 2 különböző tárolón, 1 külső helyszínen.

**Praktikus megvalósítás kisvállalkozóknak:**
- Minden fontos fájl a Google Drive-on (automatikus felhőmentés)
- Hetente manuális biztonsági mentés külső adattárolóra
- Fontos dokumentumokból email-csatolt másolat is (saját magadnak küldve)

Ha valami csak az asztalon lévő gépen van - nincs mentve.`
      },
      {
        heading: 'Az 5 legfontosabb biztonsági szabály összefoglalva',
        content: `1. ✅ **Egyedi, erős jelszavak** minden fiókhoz (jelszókezelővel)
2. ✅ **Kétfaktoros hitelesítés** a fontos fiókokon (Gmail, Facebook, banki)
3. ✅ **Felhőalapú tárolás** a fontos fájloknak (Drive, OneDrive)
4. ✅ **Rendszeres frissítések** - az operációs rendszer és az alkalmazások naprakészen tartása
5. ✅ **Gyanús emailek** - ne kattints ismeretlen feladótól érkező linkekre, ne adj meg adatokat

Ezek ingyenesek, és együttesen drámaian csökkentik a kockázatot.`
      }
    ],
    cta: { text: 'Digitális biztonság és alapismeretek tanulása', link: '/szamitogepes-alapok', label: 'Számítógépes alapok' },
    related: ['digitalis-alapok-vállalkozoknak', 'okostelefon-uzleti-eszkoznek', 'google-workspace-kezdoknek']
  },

  {
    id: 'okostelefon-uzleti-eszkoznek',
    slug: 'okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar',
    category: 'Digitális alapok',
    title: 'Okostelefon mint üzleti eszköz: mit intézhetsz el vele ma már?',
    excerpt: 'A zsebedben van a leghatalmasabb üzleti eszköz - és sokan még mindig csak hívásra és Facebookra használják. Megmutatjuk, mire képes valójában.',
    readTime: '6 perc',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    seoTitle: 'Okostelefon mint üzleti eszköz | Digitális TudásTér',
    metaDesc: 'Mit tudsz ma intézni okostelefonról? Email, számlázás, Canva, Google Workspace, AI - összefoglalva, hogyan válj mobil vállalkozóvá.',
    intro: 'Amit ma egy okostelefonnal el lehet intézni, azt 10 évvel ezelőtt egy irodai laptop és több szoftverlicenc kellett. A telefon ma nem "extra kényelem" - hanem egy valódi, mobilizálható üzleti állomás. Mutatjuk, mit tehetsz meg, amit talán még nem tudtál.',
    sections: [
      {
        heading: 'Email és kommunikáció: a mobiliroda alapja',
        content: `A Gmail mobilapplikáció többet tud, mint gondolnád. Szűrheted, archiválhatod, sablonokat állíthatsz be, és offline is megnyithatod a leveleket. Ha Google Workspace-t használsz, az összes Google-eszköz (Calendar, Drive, Meet) szinkronizálva van.

WhatsApp Business - ha ügyfelekkel kommunikálsz cseten - lehetővé teszi a katalógus létrehozását, az automatikus üdvözlőüzeneteket, és a "Várólistás" státuszt, ha elfoglalt vagy.`
      },
      {
        heading: 'Számlázás és pénzügyek mobilon',
        content: `A legtöbb népszerű magyar számlázóprogram - Billingo, Szamlazz.hu - kiváló mobilalkalmazással rendelkezik. Helyszínen kiállíthatsz számlát, PDF-et küldhetsz, és nyomon követheted a fizetési státuszt.

**Bankolás:** A legtöbb hazai bank mobilapp-on keresztül kezelhető - átutalások, egyenlegkövetés, értesítések.

**Kasszázás:** Ha fizikai bolt is van, számos mobilpénztár megoldás létezik - a SumUp vagy az iZettle termináljával kártyás fizetést is elfogadhatsz telefonról.`
      },
      {
        heading: 'Canva és tartalomkészítés mobilról',
        content: `A Canva mobilapp teljes értékű - a sablonok, a szövegszerkesztés, a képek feltöltése mind működik. Sokan kizárólag telefonon csinálják a heti posztjaikat.

**Fotó és videó:** A mai okostelefonok kamerái profi minőségű tartalmat tudnak gyártani. A natural fény + egy egyszerű telefontartó = marketingfotók anélkül, hogy fotóst kellene fogadnod.

**Reels és Stories szerkesztés:** A CapCut applikáció (ingyenes) lehetővé teszi a profi szintű mobilos videóvágást.`
      },
      {
        heading: 'Google Workspace mobilon: az iroda a zsebedben',
        content: `- **Google Drive** - fájlok megnyitása, feltöltése, megosztása
- **Google Docs** - szövegek szerkesztése és megosztása
- **Google Sheets** - táblázatok kezelése
- **Google Calendar** - naptár, emlékeztetők, találkozó-tervezés
- **Google Meet** - videóhívás bárhonnan

Mindezek mobilon teljesen ingyenesek. Nincs szükség laptopra a napi feladatok 80%-ához.`
      },
      {
        heading: 'AI mobilon: ChatGPT és más eszközök',
        content: `A ChatGPT mobil applikációja (iOS és Android) teljesen ingyenesen letölthető, és ugyanazokat a funkciókat kínálja, mint a webböngészős verzió.

Egy kisvállalkozó tipikus telefonos AI-használata:
- Menet közben gyors szöveget írat (poszt, email válasz)
- Hangüzenet-átírás (Whisper funkcióval)
- Ötletelés (pl. "adj 5 ötletet a következő heti poszthoz")

Ha még nem töltötted le a ChatGPT appot - most megteheted.`
      }
    ],
    cta: { text: 'Okostelefonon és digitálisan is otthonosan szeretnél mozogni?', link: '/ios-android', label: 'iOS & Android tanfolyam' },
    related: ['digitalis-alapok-vállalkozoknak', 'jelszovezetes-biztonsag', 'google-drive-docs-sheets']
  },

  // ─── VÁLLALKOZÓI ESZKÖZÖK ─────────────────────────────────────────────
  {
    id: 'a-10-legjobb-ingyenes-digitalis-eszkoz',
    slug: 'a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak',
    category: 'Vállalkozói eszközök',
    title: 'A 10 legjobb ingyenes digitális eszköz kisvállalkozóknak',
    excerpt: 'Nem kell sokat költeni ahhoz, hogy profin és szervezetten dolgozz. Ez a 10 ingyenes eszköz az egyik leghasznosabb befektetés, amit megtehetsz - időben.',
    readTime: '8 perc',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    seoTitle: '10 legjobb ingyenes digitális eszköz kisvállalkozóknak | Digitális TudásTér',
    metaDesc: '10 ingyenes digitális eszköz, amelyet minden kisvállalkozó ismerjen: Google Workspace, Canva, Trello, Calendly, Brevo és más nélkülözhetetlen alkalmazások.',
    intro: 'Egy jól felszerelt kisvállalkozónak ma már nincs szüksége drága szoftverekre. A legjobb eszközök nagy része ingyenesen elérhető - csak tudni kell róluk. Összeszedtük a 10 legértékesebbet.',
    sections: [
      {
        heading: '1. Google Workspace (Drive, Docs, Sheets, Gmail)',
        content: `Az alapok alapja. Ingyenes felhőalapú dokumentumkezelés, email, táblázatkezelés, prezentáció, videókonferencia - mindenhez elegendő az ingyenes csomag.

**Legjobb funkció:** Automatikus mentés és megoszthatóság. Sosem veszítesz el dokumentumot, és mindig ugyanazt a verziót látod a munkatársaiddal.`
      },
      {
        heading: '2. Canva - vizuális kommunikáció egyszerűen',
        content: `Szórólapok, posztok, prezentációk, ajánlólevelek - Canvával mindenki tud szépet csinálni. Az ingyenes verzió is nagyon gazdag.

**Legjobb funkció:** Sablonok. Soha nem kell fehér lappal indulni.`
      },
      {
        heading: '3. Trello - feladatkezelés kártyákkal',
        content: `A Trello egy vizuális feladatkezelő: kártyákon rendezheted a teendőidet oszlopokba (pl. "Tennivaló", "Folyamatban", "Kész"). Ingyenes, egyszerű, szemléletes.

**Legjobb funkció:** Megosztható táblák. Ha együttdolgozhatsz valakivel, a Trello tábla mindkettőtök előtt ugyanúgy látszik.`
      },
      {
        heading: '4. Calendly - online időpontfoglalás',
        content: `Az ingyenes Calendly lehetővé teszi, hogy egy linket küldj az ügyfélnek - ő megadja a számára megfelelő időpontot, az automatikusan bekerül a naptáradba. Nincs "jó ez az időpont?" oda-visszás emailezés.

**Legjobb funkció:** Automatikus emlékeztetők az ügyfeleknek.`
      },
      {
        heading: '5. Notion - mindenes iroda és tudásbázis',
        content: `A Notion egy rugalmas munkaterület: lehet benne feladatlista, wiki, adatbázis, projekt-tracking, naptár - és mindezt ingyen, egy platformon.

**Legjobb funkció:** Az összes szervezési igényed egy helyen kezelhető.`
      },
      {
        heading: '6. ChatGPT - AI asszisztens',
        content: `Szövegírás, ötletelés, válaszok megfogalmazása, email-sablonok - a ChatGPT ingyenes verziója naponta többször is hasznos lehet.

**Legjobb funkció:** Magyar nyelvű segítség bármilyen szövegírási feladathoz.`
      },
      {
        heading: '7. Brevo (ex-Sendinblue) - email marketing',
        content: `Az ingyenes csomag havi 300 email küldését teszi lehetővé hírlevélként. Lista kezelés, automatizálás, kampány statisztika - mind ingyenesen.

**Legjobb funkció:** Automata üdvözlősorozat új feliratkozóknak.`
      },
      {
        heading: '8. Google Forms - kérdőívek és megrendelőlapok',
        content: `Gyors kérdőíveket, megrendelési űrlapokat, visszajelzési lapokat percek alatt csinálhatsz. A válaszok automatikusan Google Sheets-be kerülnek.

**Legjobb funkció:** Teljesen ingyenes, integrál a Google ökoszisztémával.`
      },
      {
        heading: '9. Zoom / Google Meet - videókonferencia',
        content: `Az ingyenes Zoom 40 perces csoportos hívásokat enged, a Google Meet időkorlát nélküli 1:1 hívásokat. Konzultációkra, online megbeszélésekre, remote munkához nélkülözhetetlen.

**Legjobb funkció:** Böngészőből is működik - nem szükséges a másik félnek letölteni semmit.`
      },
      {
        heading: '10. Unsplash / Pexels - ingyenes minőségi fotók',
        content: `Ha nem akarsz stock fotókat fizetni, az Unsplash és Pexels teljesen ingyenes, kereskedelmi célra is felhasználható profi fotókat kínál. Weboldal, poszt, prezentáció - ezekre tökéletes.

**Legjobb funkció:** Keresőfunkció - percek alatt megtalálod a tematikus képet.`
      }
    ],
    cta: {
      text: 'Ezeket az eszközöket megtanulnád használni?',
      buttons: [
        { link: '/szamitogepes-alapok', label: 'Számítógépes alapok' },
        { link: '/vallalkozoi-digitalis-alapok', label: 'Vállalkozói digitális alapok' },
      ]
    },
    related: ['digitalis-alapok-vállalkozoknak', 'hogyan-automatizald-az-ugyfelkezelesed', 'email-marketing-kezdoknek']
  },

  {
    id: 'hogyan-automatizald-az-ugyfelkezelesed',
    slug: 'hogyan-automatizald-az-ugyfelkezelesed-ai-val',
    category: 'Vállalkozói eszközök',
    title: 'Hogyan automatizáld az ügyfélkezelésedet AI-val?',
    excerpt: 'Minden nap ugyanazokat a kérdéseket kapod? Manuálisan küldöd a visszaigazolásokat? Az automatizálás nem nagy cégeknek való luxus - hanem időt felszabadító megoldás.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800',
    seoTitle: 'Ügyfélkezelés automatizálása AI-val | Digitális TudásTér',
    metaDesc: 'Hogyan automatizáld az ügyfélkezelésedet? Chatbot, email automáció, foglalási rendszer, CRM - praktikus útmutató kisvállalkozóknak.',
    intro: 'Egy egyszerű mondat: ha valamit hetente egyszer csinálsz meg ugyanúgy - azt valószínűleg automatizálni lehet. Az ügyfélkezelés teli van ilyen ismétlődő feladatokkal: visszaigazolások, emlékeztetők, alapkérdésekre válaszok, follow-up emailek. Mit tehetünk ezekkel?',
    sections: [
      {
        heading: 'Mi az az automatizálás, és miért nem csak nagy cégeknek való?',
        content: `Az automatizálás egyszerűen azt jelenti, hogy egy digitális folyamat elvégez valamit helyetted - anélkül, hogy beavatkoznál.

Például:
- Valaki feliratkozik a hírleveledre → automatikusan kap egy üdvözlőt
- Valaki időpontot foglal → automatikus visszaigazolás és emlékeztető megy
- Valaki kitölt egy kérdőívet → te kapsz egy értesítést, és az adatok bekerülnek egy táblázatba

Ezek nem drága enterprise rendszerek - a legtöbb ingyenes vagy havi néhány ezer forint.`
      },
      {
        heading: 'Email automatizálás: a leghasznosabb kiindulópont',
        content: `Az email automatizálás azt jelenti, hogy előre megírt emaileket küld el egy rendszer meghatározott feltételek teljesülésekor.

**Példák:**
- Üdvözlősorozat (3-5 email), amikor valaki feliratkozik a lisátdra
- Emlékeztető email, ha valaki nem fejezte be a vásárlást (elhagyott kosár)
- "Köszönjük a vásárlást" email rendelés után
- Évfordulós vagy születésnapi köszöntők

**Eszközök (ingyenes plan is van):**
- Brevo (Sendinblue) - magyar felületen is elérhető, 300 email/nap ingyen
- Mailchimp - széles körben elterjedt, erős automatizálási lehetőségekkel
- ActiveCampaign - haladóbb, de hatékonyabb automatizáláshoz`
      },
      {
        heading: 'Foglalási rendszer + automatikus visszaigazolás',
        content: `Ha konzultációkat, időpontokat, oktatásokat végzel, egy online foglalási rendszer drámaian csökkentheti az oda-vissza emailezést.

**Calendly (ingyenes alap):**
- Ügyfelek saját maguk foglalnak időpontot a naptáradból
- Automatikus email-visszaigazolás
- Automatikus emlékeztető az időpont előtt 24 és 1 órával
- Szinkronizálás Google Calendar-ral

Ez egyedül megspórolhat heti 2-3 óra emailezést.`
      },
      {
        heading: 'AI chatbot a weboldalon: a 24/7-es ügyfélszolgálat',
        content: `Egy egyszerű chatbot a weboldalon képes megválaszolni a leggyakrabban feltett kérdéseket - éjjel-nappal, akkor is, amikor te alszol.

**Egyszerű megoldások:**
- **Tidio** - ingyenes csomag is van, könnyen integrálható
- **Intercom** - professzionálisabb, de drágább
- **ManyChat** - különösen Facebook Messenger és Instagram DM-re

Ne próbálj tökéletes chatbotot csinálni elsőre. Kezdd 5-10 leggyakrabban feltett kérdéssel és a rájuk adott válaszokkal. Ez már hatalmas különbséget tesz.`
      },
      {
        heading: 'Zapier és Make: az automatizálás ragasztója',
        content: `A Zapier és Make olyan platformok, amelyek összekapcsolnak különböző alkalmazásokat - automatikusan.

**Példák:**
- Valaki kitölt egy Google Forms-ot → automatikusan bekerül a Google Sheets-be ÉS kap egy emailt
- Beérkezik egy PayPal fizetés → automatikusan létrejön egy Trello-kártya a teljesítendőkhöz
- Valaki kommentál az Instagram-on → emlékeztető jön, hogy reagálj

A Zapier és Make ingyenes csomaggal is elkezdhető - és hamar rájössz, hogy "ezek nem is bonyolultak".`
      },
      {
        heading: 'Hol kezdd el?',
        content: `Az automatizálás nem egyszerre, hanem lépésről lépésre épül fel.

**Ajánlott sorrend:**
1. Időpontfoglalás → Calendly (ma, ingyenesen)
2. Üdvözlő email sorozat → Brevo/Mailchimp (ezen a héten)
3. AI chatbot a weboldalra → Tidio (következő hónap)
4. Zapier-kapcsolatok a legismétlődőbb folyamatokhoz (amikor már ráérzel)

Minden automatizálás, amit egyszer beállítasz, utána hetek, hónapok során megtérül - az időd formájában.`
      }
    ],
    cta: { text: 'AI automatizáció cégeknek - kérd az ajánlatunkat!', link: '/ai-automatizacio-cegeknek', label: 'AI Automatizáció' },
    related: ['mi-az-a-chatgpt', 'email-marketing-kezdoknek', 'a-10-legjobb-ingyenes-digitalis-eszkoz']
  },

  {
    id: 'email-marketing-kezdoknek',
    slug: 'email-marketing-kezdoknek-hogyan-kommunikalj-hatekonyan-ugyfelekkel',
    category: 'Vállalkozói eszközök',
    title: 'Email marketing kezdőknek: hogyan kommunikálj hatékonyan az ügyfeleiddel?',
    excerpt: 'Az email-lista az egyetlen marketingcsatorna, ami teljesen a tiéd - nincs algoritmus, nincs korlátozás. Megmutatjuk, hogyan építsd fel és használd okosan.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800',
    seoTitle: 'Email marketing kezdőknek | Digitális TudásTér',
    metaDesc: 'Email marketing alapok kisvállalkozóknak: hogyan építs listát, írj hatékony hírlevelet, és hogyan tartsd meg az olvasók figyelmét? Érthetően elmagyarázva.',
    intro: 'Az email marketing nem divatos téma. A Reels, a TikTok, az AI chatbotok árnyékában az email szinte idejétmúltnak tűnik - de statisztikailag az egyik legmagasabb megtérülésű marketingcsatorna. Miért? Mert az email-listád a tiéd. Nincs algoritmus, nincs eléréscsökkenés, nincs platform-felfüggesztés.',
    sections: [
      {
        heading: 'Miért az email lista a legbiztosabb marketingeszköz?',
        content: `A közösségi médiás követőid "kölcsönben vannak". Ha a Facebook megváltoztatja az algoritmust (ami rendszeresen megtörténik), az elérésed zuhanni fog - és te nem tehetsz semmit.

Az email-listád te irányítod. A feliratkozóid megadták a saját email-jüket, és te közvetlenül eléred őket. Nincs közte algoritmus. Nincs "fizess, hogy lássák".

**A számok:** Az email marketing átlagos ROI-ja (megtérülése) 36:1 - azaz minden 1 befektetett dollárra 36 dollár jön vissza. Ez messze a legjobb arány minden marketingcsatorna közt.`
      },
      {
        heading: 'Hogyan gyűjts feliratkozókat?',
        content: `Sokan azt gondolják: "Szétküldöm a hírleveleimet a meglévő kontaktjaimnak." Ez nem legális, ha nem adtak kifejezett hozzájárulást.

**A helyes módszer:**
- Adj értéket cserébe a feliratkozásért (pl. "Iratkozz fel, és ingyen megküldöm az 5 leghasznosabb Google-tippem PDF-ben")
- Helyezz feliratkozási formot a weboldalad főoldalára és a blog cikkek végére
- Linkeld a social médiás bejegyzéseidből
- Adj meg feliratkozási lehetőséget Calendly foglalásnál, Google Forms-nál
- Kérd meg személyesen az ügyfeleket az eseményeken

**Minőség > mennyiség.** Jobb 200 érdeklődő feliratkozó, mint 2000 figyelmen kívül hagyó.`
      },
      {
        heading: 'Mi legyen a hírlevélben?',
        content: `A legnagyobb hiba, amit a vállalkozók elkövetnek: minden levél reklám. "Vegyél, csináljunk együtt, ajánlatom van."

Az emberek megszokásból leiratkoznak az ilyen levelekről.

**A 80/20 szabály:** Az emails kommunikáció 80%-a értékes tartalom (tanácsok, tippek, esetek, tanulságok), 20%-a kapcsolódhat közvetlen ajánlathoz.

**Tartalomötletek:**
- "A hét tippje" - egy rövid, azonnal alkalmazható tanács
- Eset-tanulmány - egy ügyfél sikertörténete
- A kulisszák mögül - te hogyan dolgozol, mi inspirál
- Kérdések és válaszok - olvasói kérdés megválaszolása
- Exkluzív ajánlat az előfizetőknek (nem mindenkinek)`
      },
      {
        heading: 'Mikor és milyen gyakran küldj?',
        content: `**Nincs egyetlen helyes válasz** - de van néhány bevált megközelítés:

- **Hetente egyszer:** Az egyik leggyakoribb frekvencia. Következetes, de nem túl sűrű.
- **Kéthetente egyszer:** Ha nincs elég tartalmad hetente, ez is teljesen elfogadható.
- **Havonta egyszer:** Minimum. Ha ritkábban küldesz, az emberek elfelejtik, hogy feliratkoztak.

**A kulcs a következetesség.** Jobb havonta egyszer kiszámítható levél, mint évente egyszer "most jutott eszembe".

**A legjobb napok:** Kedd-csütörtök, délelőtt 9-11 között - ez az iparági általánosság, de tesztelés szükséges.`
      },
      {
        heading: 'Hogyan mérd a sikerességet?',
        content: `Az email marketing szépségei közé tartozik, hogy minden mérhető.

**Fő mutatók:**
- **Megnyitási arány (open rate):** 20-30% átlagos, 30%+ jónak számít
- **Kattintási arány (click rate):** 2-5% jó, 5%+ kiváló
- **Leiratkozók aránya:** Ha 1% felett van levélküldésként, érdemes felülvizsgálni a tartalmat

**Eszközök:** A Brevo, Mailchimp, ActiveCampaign mind részletes statisztikát mutat. Minden levélküldés után tekintsd meg, mi működött - és mit csinálsz máshogy legközelebb.`
      }
    ],
    cta: { text: 'Segítünk az email marketing beállításában!', link: '/konzultacio', label: 'Személyes konzultáció' },
    related: ['hogyan-automatizald-az-ugyfelkezelesed', 'miert-nem-eleg-a-facebook', 'a-10-legjobb-ingyenes-digitalis-eszkoz']
  },

  // ─── ÚJ WEBOLDAL CIKK ────────────────────────────────────────────────
  {
    id: 'weboldal-lavanyzterv-arajanlat',
    slug: 'weboldal-lavanyzterv-arajanlat-vallalkozoknak',
    category: 'Weboldal és webshop',
    title: 'Milyen weboldal illik a vállalkozásodhoz? Kérj látványterves árajánlatot 2 napon belül',
    excerpt: 'Tölts ki egy 5–10 perces kérdőívet, mutass 3 weboldalt, ami tetszik, és 2 napon belül kapsz egy személyre szabott weboldal-látványtervet és árajánlatot.',
    readTime: '8 perc',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
    seoTitle: 'Weboldal látványterv és árajánlat vállalkozóknak | Digitális TudásTér',
    metaDesc: 'Tölts ki egy 5–10 perces kérdőívet, mutass 3 weboldalt, ami tetszik, és 2 napon belül kapsz egy személyre szabott weboldal-látványtervet és árajánlatot.',
    intro: 'Sok vállalkozó pontosan érzi, hogy szüksége lenne egy új vagy jobb weboldalra - mégsem tud elindulni. Nem azért, mert nem fontos neki, hanem mert túl sok a kérdés: milyen legyen a dizájn, milyen szöveg kerüljön rá, mennyibe kerülhet, milyen funkciók kellenek, és hogyan lehet elkerülni a sablonos megoldásokat? Ez a cikk megmutatja, hogy nem kell vakon beleugrani - van egy sokkal okosabb kiindulópontot.',
    sections: [
      {
        heading: 'Miért nehéz jól elindítani egy weboldalprojektet?',
        content: `A legtöbb vállalkozó nem tud szakmai nyelven fogalmazni, amikor weboldalt kér. Ez teljesen érthető - miért is kellene? De épp ebből ered a legtöbb félresiklott projekt.

Valaki azt mondja: "Szeretnék egy szép, modern weboldalt." A fejlesztő bólint, és elkezd dolgozni. Az eredmény: egy technikailag rendben lévő oldal, ami mégsem az, amit a vállalkozó elképzelt - mert a "szép és modern" mögött mindenki mást látott.

**A weboldal nem csak színekből és menüpontokból áll.** Mögötte van egy cél: mi a látogató dolga az oldalon? Van egy ügyfélút: honnan jön, merre megy, mit tegyen? Van egy bizalomépítő logika: miért higgyenek neked? Van egy márkaérzet: hogyan érezzék magukat az oldalon? És van egy konverziós elem: mi készteti őket cselekvésre?

Ha ezeket nem tisztázzuk az elején, a legjobb fejlesztő sem tud jó eredményt hozni. A kiindulópontot el kell találni - és éppen erre való az árajánlattal egybekötött kiinduló látványterv.`
      },
      {
        heading: 'Mi az az árajánlattal egybekötött kiinduló látványterv?',
        content: `Ez egy előkészítő szolgáltatás, ami két problémát old meg egyszerre: a "nem tudok tisztán fogalmazni" és az "nem tudom, mennyibe kerül majd" gondot.

A folyamat egyszerű:

**1. Kitöltesz egy 25 kérdéses kérdőívet.** A kérdések nem technikai jellegűek - a vállalkozásodról, a célközönségedről, a versenytársaidról, a hangnemről és az elvárásaidról szólnak. Olyan kérdések, amiket minden jó webfejlesztőnek meg kellene kérdeznie - de ritkán kérdeznek meg.

**2. Megmutatod, milyen weboldalak tetszenek neked.** Nem azért, hogy lemásoljuk, hanem azért, hogy megértjük a vizuális ízlésedet, a hangulatot, amit szeretnél. Lehet, hogy csak egy szín tetszik valamelyiken, vagy az elrendezés, vagy a gombok stílusa - ez is elég.

**3. A válaszok alapján 2 napon belül elkészítünk neked:** egy személyre szabott árajánlatot, egy kiinduló vizuális irányt (látványterv vázlatot), javasolt oldalstruktúrát, és első szakmai visszajelzést.

Ez nem egy kötelezettség - hanem egy tiszta kiindulópont, amiből okosabb döntéseket lehet hozni.`
      },
      {
        heading: 'Mit kell előkészítened a kérdőív kitöltése előtt?',
        content: `A felkészülés kb. 5–10 percet vesz igénybe - és megéri, mert az előkészítés minőségén múlik az árajánlat pontossága is.

**Amit érdemes előre megcsinálni:**

- Nézz körül az interneten, és keress legalább **3 weboldalt, ami tetszik neked.** Nem kell, hogy tökéletes legyen, nem kell, hogy ugyanolyan iparágból legyen. Elég, ha valami megfog rajta: a szín, az elrendezés, a hangulat, a képek, a gombok stílusa, az egész érzet.

- **Mentsd el a linkeket** egy egyszerű注 Notes / Notepad fájlba vagy telefonos feljegyzésbe - a kérdőívben meg kell adni ezeket.

- Ha van már logód, márkacolored, vagy bármilyen vizuális irány - ezeket szintén jó kéznél tartani.

- Gondolkozz el azon: **mi a weboldalad fő célja?** Kapcsolatfelvétel? Időpontfoglalás? Megrendelés? Portfólió bemutatása? Termékek értékesítése? Ez az egy kérdés sokat segít.

Nincs "rossz" válasz és nincs "hülye" kérdés. A kérdőív arra van kitalálva, hogy kihozza belőled azt, amit érzeksz, de esetleg nem tudsz szakmai szavakkal megfogalmazni.`
      },
      {
        heading: 'Mit kapsz 2 napon belül?',
        content: `A kérdőív kitöltése után 2 munkanapon belül megkapsz mindent, ami ahhoz kell, hogy tisztán láss:

- **Személyre szabott weboldal- vagy webshopirány** - a vállalkozásodra, célközönségedre és igényeidre szabva
- **Kiinduló látványterv** - vizuális vázlat, ami megmutatja a stílust, a hangulatot és az elrendezési logikát
- **Részletes árajánlat** - pontosan mit tartalmaz, mennyibe kerül, milyen ütemezéssel készül
- **Javasolt oldalstruktúra** - milyen oldalak legyenek, mit tartalmazzon mindegyik
- **Technikai és marketinges irány** - platform, SEO, mobilbarátság, sebességoptimalizálás
- **Első szakmai visszajelzés** - merre érdemes elindulni, mi az, amire most fókuszálj, mi az, amit később fejlesszél

Ez az, amivel egy profi projektnek indulnia kell - de amire a legtöbb vállalkozó soha nem kap lehetőséget.`
      },
      {
        heading: 'Ez nem sablon, hanem iránytű',
        content: `Fontos érteni: a kiinduló látványterv nem egy kész weboldal. Nem is az a célja, hogy az legyen.

**A célja az, hogy iránytűt adjon.** Egy tiszta, személyre szabott kiindulási pontot, ami alapján:
- Te is pontosan tudod, mire számíthatsz
- Az ajánlat valós és pontos lesz - nem "majd kiderül, mennyibe kerül"
- A fejlesztés folyamata gyorsabb és simább lesz
- Az eredmény közelebb lesz ahhoz, amit valójában szerettél volna

A legtöbb sikertelen weboldalprojekt ott csúszik el, ahol nem volt tiszta a kezdés. A látványterves árajánlat ezt a hibát hárítja el - mielőtt egyetlen sor kód is megszületne.`
      },
      {
        heading: 'Weboldal vagy webshop? Már az elején számít',
        content: `Nem mindegy, milyen típusú online jelenlétre van szükséged - mert teljesen különböző szerkezet, funkció és fejlesztési idő kell hozzájuk.

**Más kell, ha:**
- Szolgáltatást nyújtasz, és kapcsolatfelvétel, időpontfoglalás a cél → bemutatkozó weboldal
- Terméket árulsz, és online vásárlás a cél → webshop
- Bemutatkozó oldalt szeretnél, de idővel webshoppá bővítenéd → hibrid, tervezésigényes megoldás
- Oktatást, tanfolyamot kínálsz és letölthető anyagokat árulsz → digitális termékplatform
- Helyi vállalkozást vezetsz, és az online jelenlét célja az érdeklődők bevonzása → egyoldalas vagy 5 oldalas weboldal

Ezért a kérdőívünk tartalmaz technikai kérdéseket is - nem azért, hogy bonyolítsuk a dolgot, hanem hogy az árajánlat tényleg a te helyzetedre szóljon.`
      },
      {
        heading: 'Kinek ajánlott?',
        content: `Ez a szolgáltatás akkor hasznos, ha valamelyik pont vonatkozik rád:

- **Induló vállalkozóként** most építed fel az online jelenlétedet és szeretnél jól indulni
- **Szolgáltatóként** (coach, tanácsadó, terapeuta, oktató, kézműves, fodrász, egészségügyi szakember) bemutatkozó oldalt keresel
- **Helyi vállalkozásvezetőként** (étterem, üzlet, szalon, kisiparos) jobban szeretnél megtalálhatóvá válni online
- **Webshopot tervezel**, és nem tudod, hol és hogyan érdemes elkezdeni
- **Meglévő weboldalad van, de** elavult, zavaros, nem elég modern, vagy nem hoz elég érdeklődőt és szeretnéd megújítani
- **Korábban már megrendeltél weboldalt**, de nem voltál elégedett az eredménnyel, és most okosabban szeretnél nekivágni`
      },
      {
        heading: 'Kinek nem ajánlott?',
        content: `Becsületesen szólva: ez a megközelítés nem mindenkinek való - és jobb ezt előre kimondani.

**Nem ajánlott, ha:**
- Azonnal, átgondolás nélkül szeretnél valami "összehozni" - a látványterv a gondos tervezés eszköze, nem a sietség barátja
- Nem vagy hajlandó megválaszolni az alapvető kérdéseket a vállalkozásodról - mert ezek nélkül nem lehet személyre szabott eredményt hozni
- Kizárólag a legolcsóbb megoldást keresed, és a márkaélmény, a minőség és a stratégia nem szempont - erre vannak template-alapú önkiszolgáló oldalépítők
- Nincs tiszta elképzelésed arról, mit szeretnél elérni az oldallal - ilyenkor inkább egy konzultációval érdemes indítani, hogy először a stratégiát tegyük rendbe

Ha egyik pontban sem ismersz magadra - valószínűleg te vagy a tökéletes jelölt.`
      },
      {
        heading: 'Hogyan indulj el? 4 egyszerű lépés',
        content: `Nincs bonyolult folyamat, nincs előzetes kötelezettség:

1. **Gyűjts össze legalább 3 inspiráló weboldalt** - bármilyen iparágból, ami valamilyen okból tetszik neked
2. **Mentsd el a linkeket** egy feljegyzésbe, hogy kéznél legyenek a kérdőív kitöltésekor
3. **Töltsd ki a 25 kérdéses kérdőívet** - kb. 5–10 perc, nem technikai, csak a vállalkozásodról és az igényeidről szól
4. **Mi 2 munkanapon belül elkészítjük** az árajánlatot és a kiinduló látványtervet - és visszajelzünk

Ennyi. Nem kell előre fizetni semmit. Nem kell dönteni arról, hogy "csináljuk-e". Csak egy tiszta kép arról, milyen irányba érdemes elmenni - és mennyibe kerül.`
      }
    ],
    cta: {
      text: 'Ha szeretnéd végre tisztán látni, milyen weboldal illene a vállalkozásodhoz - kérd a látványterves árajánlatot!',
      buttons: [
        { link: '/weboldal-keszites', label: 'Megnézem a weboldal-készítés oldalt' },
        { link: '/konzultacio', label: 'Konzultációt kérek' },
      ]
    },
    related: ['weboldal-vagy-webshop', 'miert-nem-eleg-a-facebook', 'hogyan-talaljanak-rad-google-ban']
  },

  // ─── ÚJ WEBSHOP KÉRDŐÍV CIKK ─────────────────────────────────────────
  {
    id: 'webshop-latanyvterv-arajanlat',
    slug: 'webshop-indito-kerdoiv-es-latvanytervs-arajanlat',
    category: 'Weboldal és webshop',
    title: 'Webshop indító kérdőív és látványterves árajánlat - 2 napon belül',
    excerpt: 'Tölts ki egy 10 perces webshop-előkészítő kérdőívet, mutass legalább 3 webshopot, ami tetszik, és 2 napon belül elkészítjük a webshopod kiinduló látványtervét és árajánlatát.',
    readTime: '7 perc',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    seoTitle: 'Webshop látványterv és árajánlat vállalkozóknak | Digitális TudásTér',
    metaDesc: 'Tölts ki egy 10 perces webshop kérdőívet, mutass 3 webshopot, ami tetszik, és 2 napon belül kapsz kiinduló látványtervet és árajánlatot.',
    intro: 'Sokan pontosan érzik, hogy kellene egy webshop - de nem tudnak elindulni. Nem azért, mert nem akarják, hanem mert túl sok a kérdés: milyen platform, hány termék, hogyan nézzek ki, mi kerül bele, mennyibe kerül? Ez a cikk megmutatja, hogy van egy sokkal okosabb módja az indulásnak: nem vakon beleugrani, hanem előbb tervvel nekivágni.',
    sections: [
      {
        heading: 'Miért nem elég az, hogy „akarok egy webshopot"?',
        content: `Sokan azzal keresik meg a webshop-fejlesztőket: „Szeretnék egy webshopot, olcsón és gyorsan." Ez érthető. De a valóság az, hogy ha nincs előzetesen átgondolt terv, a projekt szinte mindig megakad, elhúzódik, vagy az eredmény nem az lesz, amit képzeltél.

**Miért?** Mert egy webshop mögött rengeteg döntés van:
- Milyen platformra épüljön?
- Lesznek termékváltozatok (méret, szín, típus)?
- Kell-e számlázó integráció, online fizetés, szállítási modul?
- Ki kezeli majd nap mint nap?
- Milyen legyen a dizájn - letisztult, laza, prémium, vidám?
- Mit lát a vásárló, ha rákeres a termékedre?

Ezek nem technikai kérdések - hanem stratégiai döntések. És ha ezeket nem tisztázzuk az elején, a legjobb fejlesztő sem tud jó webshopot csinálni.`
      },
      {
        heading: 'Mi az a webshop indító kérdőív és látványterves árajánlat?',
        content: `Ez egy előkészítő szolgáltatás, ami két problémát old meg egyszerre: a „nem tudok pontosan fogalmazni" és az „nem tudom, mennyibe fog kerülni" gondot.

A folyamat:

**1. Kitöltesz egy 30 kérdéses webshop-előkészítő kérdőívet.** A kérdések nem technikai jellegűek - a vállalkozásodról, a termékeidről, a vásárlóidról, a funkcióigényeidről és az elvárásaidról szólnak. Lépésről lépésre haladunk.

**2. Megmutatod, milyen webshopok tetszenek neked.** Legalább 3 webshopot kell megadnod - és egy-két mondatban leírni, mi tetszik bennük. Nem azért, hogy lemásoljuk, hanem hogy megértjük a vizuális ízlésedet és a hangulatot, amit szeretnél.

**3. 2 munkanapon belül elkészítjük:** egy személyre szabott webshop-árajánlatot, egy kiinduló vizuális irányt (látványterv-vázlatot), javasolt platformot és struktúrát, valamint első szakmai visszajelzést.

Nincs előzetes fizetési kötelezettség - csak egy tiszta kép arról, merre érdemes elindulni.`
      },
      {
        heading: 'Mit kell előkészítened a kérdőív előtt?',
        content: `Csak néhány dolog kell, hogy a kérdőív kitöltése értékelhető legyen:

**Keresd meg legalább 3 webshopot, ami tetszik neked.** Nem kell, hogy ugyanolyan iparágból legyenek - az a fontos, hogy legyen valami, ami megfog rajtuk. Lehet a szín, az elrendezés, a termékképek stílusa, a kosár gomb, az egész hangulat.

**Mentsd el a linkeket** - a kérdőívben ezeket meg kell adnod.

**Gondold végig a termékkínálatodat:** milyen termékekkel indulsz, hány darabbal, lesznek-e változatok (méret, szín, típus)?

**Döntsd el, ki fogja majd kezelni a webshopot** - te magad, egy asszisztens, valaki a csapatból? Ez befolyásolja a platform és az irányítópult megválasztását.

Ha ezek megvannak, a kérdőív kitöltése kb. 10 percet vesz igénybe.`
      },
      {
        heading: 'Mit kapsz 2 napon belül?',
        content: `A kérdőív kitöltése után 2 munkanapon belül visszajelzünk az alábbiakkal:

- **Javasolt platform** - UNAS, Shoprenter, WooCommerce vagy más, az igényeidre szabva
- **Kiinduló látványterv-vázlat** - vizuális irány, ami megmutatja a hangulatot és elrendezési logikát
- **Részletes árajánlat** - mit tartalmaz, mennyibe kerül, milyen ütemezéssel készül el
- **Webshop struktúra-javaslat** - milyen oldalak, milyen kategóriák, milyen főoldal-logika
- **Funkció-priorizálás** - mi kell most, mi kerülhet később
- **Első szakmai visszajelzés** - mire figyelj az indulásban, mi az, amit ne hagyj ki

Ez az, amivel egy komoly webshop-projektet el kell kezdeni - de amire legtöbben sosem kapnak lehetőséget.`
      },
      {
        heading: 'Nem csak webshopot, hanem olyan áruházat tervezünk, amit valóban értesz és kezelsz',
        content: `Az egyik leggyakoribb webshop-probléma: a vállalkozó megkapja az elkészült webshopot, aztán nem tud benne eligazodni. Nem tudja feltölteni a termékeket, nem tudja módosítani az árakat, nem érti a rendeléskezelést.

Ez nem az ő hibája. Ez a fejlesztő hibája - aki kiadta a kulcsot, de nem mutatta meg a kapcsolókat.

Mi másképp dolgozunk: az átadás után **személyes betanítást tartunk**, amíg magabiztosan nem kezeled a webshopodat. Termékfeltöltéstől, rendeléskezelésen át, egészen a számlázásig.

Mert a webshop nem egy kész termék, amit bevételre rakunk. **Ez egy eszköz - amit érteni és használni kell.**`
      },
      {
        heading: 'Fizikai vagy digitális termék? Mindkettőre van megoldás',
        content: `Sokan azt hiszik, hogy webshop csak fizikai termékekhez kell. Nem igaz.

**Fizikai termékek esetén** a webshop tartalmaz készletkezelést, szállítási modul integrációt (GLS, Foxpost, DPD), online fizetést (SimplePay, Barion, Stripe), számlázó integrációt és rendeléskezelést.

**Digitális termékek esetén** (e-book, PDF, sablon, kurzus, letölthető anyag) más struktúra kell: automatikus letöltési link, digitális számlázás, email-alapú teljesítés.

**Mindkét típus esetén** az előkészítő kérdőív segít kideríteni, milyen platformat és megoldást érdemes választani.`
      },
      {
        heading: 'Kinek szól ez a szolgáltatás?',
        content: `Ez az előkészítő kérdőív + látványterves árajánlat akkor hasznos, ha:

- **Most indítasz webshopot**, és nem tudod, hol és hogyan kezdj
- **Meglévő webshopod van**, de elégedetlen vagy vele, és meg szeretnéd újítani
- **Fizikai vagy digitális terméket** szeretnél értékesíteni online
- **Kézműves vagy kreatív vállalkozó** vagy, és szép, márkahű webshopot szeretnél
- **Helyi vállalkozásod van**, és online is el szeretnéd kezdeni az értékesítést
- **Nem tudod, mennyibe kerül** - és szeretnéd, mielőtt bármit döntesz

Nem kötelez semmire. A kérdőív kitöltése után kapsz egy képet - és te döntesz.`
      },
      {
        heading: 'Hogyan indulj el? 4 lépés',
        content: `1. **Gyűjts 3 inspiráló webshopot** - bármilyen iparágból, ami valamilyen okból tetszik
2. **Mentsd el a linkeket** és írd fel, mi tetszik rajtuk
3. **Töltsd ki a webshop-előkészítő kérdőívet** - kb. 10 perc, lépésről lépésre haladunk
4. **2 munkanapon belül visszajelzünk** az árajánlattal és a látványterv-iránnyal

Nincs előzetes fizetési kötelezettség. Nincs kötelezettség. Csak egy tiszta kiindulópont.`
      }
    ],
    cta: {
      text: 'Ha szeretnéd tudni, milyen webshopra van szükséged - és mennyibe kerül - töltsd ki a kérdőívet!',
      buttons: [
        { link: '/webshop-kerdoiv', label: 'Kitöltöm a webshop kérdőívet' },
        { link: '/webshop-keszites', label: 'Webshop készítés oldal' },
      ]
    },
    related: ['webshop-inditas-lepesrol-lepesre', 'weboldal-vagy-webshop', 'miert-nem-eleg-a-facebook']
  },
];

// Enhanced cikkek felülírják az eredetieket (id alapján), majd DTT képeket alkalmazunk
export const articles = _originalArticles.map((a) => {
  const enhanced = ALL_ENHANCED.find((e) => e.id === a.id);
  return applyDTTImages(enhanced || a);
});

export const getCategoryColor = (category) => {
  const colors = {
    'AI érthetően': '#7C3AED',
    'Google tippek': '#1A73E8',
    'Canva tippek': '#00C4CC',
    'Weboldal és webshop': '#F97316',
    'Digitális alapok': '#059669',
    'Vállalkozói eszközök': '#DC2626',
  };
  return colors[category] || '#7C3AED';
};

export const CATEGORIES = ['Összes', 'AI érthetően', 'Google tippek', 'Canva tippek', 'Weboldal és webshop', 'Digitális alapok', 'Vállalkozói eszközök'];

export const getArticleBySlug = (slug) => articles.find(a => a.slug === slug);
export const getRelatedArticles = (ids) => articles.filter(a => ids.includes(a.id));