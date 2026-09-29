# Digitális TudásTér – Base44 → WordPress / Elementor

Migrációs munkaterület. A `base44-source/` mappa a Base44 Builder export 2026-09-29-i pillanatképe. Nem WordPress alkalmazás, és nem szabad a tárhelyre WP témaként feltölteni.

## Jelenlegi állapot

- [MIGRATION-INVENTORY.md](MIGRATION-INVENTORY.md): 84 deklarált útvonal, 10 szerverfüggvény, 8 entitás, külső képek és funkcionális kockázatok.
- [elementor/dtt-home-hero.json](elementor/dtt-home-hero.json): a kezdőlap nyitó része és bizalmi sávja, **47 natív Elementor konténer/szöveg/gomb elemként**. Ez szerkeszthető prototípus, nem a teljes kezdőlap vagy a teljes webhely.
- [tools/build_home_hero.py](tools/build_home_hero.py): reprodukálható sablongenerátor a forrás szövegeiből, színeiből és képhivatkozásaiból.
- [elementor/dtt-home-page-wip.json](elementor/dtt-home-page-wip.json): a kezdőlap **15 látható szakasza, 496 natív Elementor elemmel**, a Base44 `Home.jsx` sorrendjében. A `CTASection` forráskomponens `null` értéket ad vissza, így a forrásoldalon sem jelenít meg külön CTA szakaszt. Ez munkaváltozat: a tartalom és az alapelrendezés átkerült, de a részletek vizuális egyezése és az animációk még nincsenek igazolva.
- [tools/build_home_page.py](tools/build_home_page.py): a teljes kezdőlap munkaváltozatának generátora.

## Kipróbálás a `.local` WordPress oldalon

1. A LocalWP-ben nyisd meg a helyi WordPress adminját. Telepítsd és aktiváld az Elementort, majd használj egy teljes szélességű, tiszta oldalsablont (például Elementor Canvas) a külön prototípus oldalon.
2. Elementor → Sablonok → Mentett sablonok → Sablon importálása: válaszd az `elementor/dtt-home-page-wip.json` fájlt. A kisebb próbához használhatod a `dtt-home-hero.json` fájlt. Az Elementor [JSON sablonimportot támogat](https://elementor.com/help/template-library/).
3. Új, nem publikus helyi oldalon nyisd meg az Elementor szerkesztőt, és szúrd be a sablont. A címsorokat, gombokat, képháttereket, méreteket és színeket a megfelelő Elementor elemen szerkeszd.
4. Ellenőrizd asztali, táblagépes és mobilnézetben a Base44 eredetivel együtt. Az első sablonhoz még nem történt böngészős összehasonlítás helyi WP oldallal.

**Fontos:** a prototípus külső Unsplash és Base44 média URL-eket használ, ugyanúgy, ahogy a forrás. A végleges változatban a megfelelő jogú képeket a WordPress médiatárába kell átvinni. A parallax, a mágneses kártyák, a referenciafutószalag, a „további tanfolyam” helyben bővülő lista és a teljes navigáció még nincsenek megvalósítva; egyes elrendezési részletek eltérnek. A JSON-t jelen környezetben szerkezetileg ellenőriztük, Elementorban importálni és vizuálisan tesztelni csak működő WordPress példányban lehet.

## Következő migrációs munkák

1. Helyi WP példányon import és vizuális QA; a kezdőlap szakaszainak pixelpontos finomítása és interakcióinak pótlása.
2. Közös fejléc, lábléc, reszponzív menü; minden nyilvános oldal és dinamikus cikk/tanfolyam sablonok.
3. Média és adatimport; kosár/fizetés, regisztráció, űrlapok, események, hírlevél, adminfunkciók WordPress oldali megvalósítása és tesztje.
4. Jogi és analitikai ellenőrzés, helyi végpontok, majd külön jóváhagyott éles tárhelymigráció.

Az Elementor az oldalak szerkesztője; a Stripe, Base44 hitelesítés, HubSpot/Resend, reCAPTCHA és adatentitások nem válnak automatikusan Elementor elemmé. Ezekhez WP bővítmény vagy egyedi szerveroldali kód és biztonságos adatátvitel szükséges.
