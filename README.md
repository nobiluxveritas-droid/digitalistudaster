# Digitális TudásTér – Base44 → WordPress / Elementor

Migrációs munkaterület. A `base44-source/` mappa a Base44 Builder export 2026-09-29-i pillanatképe. Nem WordPress alkalmazás, és nem szabad a tárhelyre WP témaként feltölteni.

## Jelenlegi állapot

- [MIGRATION-INVENTORY.md](MIGRATION-INVENTORY.md): 84 deklarált útvonal, 10 szerverfüggvény, 8 entitás, külső képek és funkcionális kockázatok.
- [elementor/dtt-home-hero.json](elementor/dtt-home-hero.json): a kezdőlap nyitó része és bizalmi sávja, **47 natív Elementor konténer/szöveg/gomb elemként**. Ez szerkeszthető prototípus, nem a teljes kezdőlap vagy a teljes webhely.
- [tools/build_home_hero.py](tools/build_home_hero.py): reprodukálható sablongenerátor a forrás szövegeiből, színeiből és képhivatkozásaiból.

## Kipróbálás a `.local` WordPress oldalon

1. A LocalWP-ben nyisd meg a helyi WordPress adminját. Telepítsd és aktiváld az Elementort, majd használj egy teljes szélességű, tiszta oldalsablont (például Elementor Canvas) a külön prototípus oldalon.
2. Elementor → Sablonok → Mentett sablonok → Sablon importálása: válaszd az `elementor/dtt-home-hero.json` fájlt. Az Elementor [JSON sablonimportot támogat](https://elementor.com/help/template-library/).
3. Új, nem publikus helyi oldalon nyisd meg az Elementor szerkesztőt, és szúrd be a sablont. A címsorokat, gombokat, képháttereket, méreteket és színeket a megfelelő Elementor elemen szerkeszd.
4. Ellenőrizd asztali, táblagépes és mobilnézetben a Base44 eredetivel együtt. Az első sablonhoz még nem történt böngészős összehasonlítás helyi WP oldallal.

**Fontos:** a prototípus külső Unsplash képhivatkozásokat használ, ugyanúgy, ahogy a forrás. A végleges változatban a megfelelő jogú képeket a WordPress médiatárába kell átvinni. Az animációs/mágneses kártyamozgás és a teljes navigáció ebben az első mintában még nincs megvalósítva. A JSON-t jelen környezetben szerkezetileg ellenőriztük, Elementorban importálni csak működő WordPress példányban lehet.

## Következő migrációs munkák

1. Helyi WP példányon import és vizuális QA; a kezdőlap összes további szakaszának átépítése natív Elementor elemekkel.
2. Közös fejlécek, lábléc, reszponzív menü; minden nyilvános oldal és dinamikus cikk/tanfolyam sablonok.
3. Média és adatimport; kosár/fizetés, regisztráció, űrlapok, események, hírlevél, adminfunkciók WordPress oldali megvalósítása és tesztje.
4. Jogi és analitikai ellenőrzés, helyi végpontok, majd külön jóváhagyott éles tárhelymigráció.

Az Elementor az oldalak szerkesztője; a Stripe, Base44 hitelesítés, HubSpot/Resend, reCAPTCHA és adatentitások nem válnak automatikusan Elementor elemmé. Ezekhez WP bővítmény vagy egyedi szerveroldali kód és biztonságos adatátvitel szükséges.
