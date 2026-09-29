# Digitális TudásTér – Base44 export leltár

Forrás: a 2026-09-29-én letöltött Base44 ZIP. Ez forráskódleltár, nem működési teszt.

- Exportált fájlok: **295**
- Kifejezett React útvonalak: **84** (a `/admin` alútvonalak és a dinamikus `/tudastar/:slug` külön kezelendők)
- Oldalmodulok a `src/pages` alatt: **83**
- Base44 szerverfüggvények: **10**; entitások: **8**
- Forrásban hivatkozott külső képek: **211** egyedi URL (a ZIP nem tartalmaz helyi képállományokat)

## Útvonalak

| Útvonal | Forráskomponens | Migrációs jelleg |
|---|---|---|
| `/` | `./pages/Home` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok` | `./pages/Courses` | Elementor oldal + működés vizsgálata |
| `/google-alapok` | `./pages/courses/GoogleAlapok` | Elementor oldal + működés vizsgálata |
| `/canva` | `./pages/courses/Canva` | Elementor oldal + működés vizsgálata |
| `/szamitogepes-alapok` | `./pages/courses/SzamitogepesAlapok` | Elementor oldal + működés vizsgálata |
| `/ios-android` | `./pages/courses/IosAndroid` | Elementor oldal + működés vizsgálata |
| `/ai-alapozas` | `./pages/courses/AIAlapozas` | Elementor oldal + működés vizsgálata |
| `/ai-a-munkaban` | `./pages/courses/AIMunkaban` | Elementor oldal + működés vizsgálata |
| `/ai-otthon` | `./pages/courses/AIOtthon` | Elementor oldal + működés vizsgálata |
| `/webshop-kihivas` | `./pages/courses/WebshopKihivas` | Elementor oldal + működés vizsgálata |
| `/vallalkozoi-digitalis-alapok` | `./pages/courses/VallalkozoiAlapok` | Elementor oldal + működés vizsgálata |
| `/ai-automatizacio-cegeknek` | `./pages/AIAutomation` | Elementor oldal + működés vizsgálata |
| `/weboldal-keszites` | `./pages/WebDev` | Elementor oldal + működés vizsgálata |
| `/webshop-keszites` | `./pages/WebShop` | Elementor oldal + működés vizsgálata |
| `/marketing-csomagok` | `./pages/MarketingCsomagok` | Elementor oldal + működés vizsgálata |
| `/konzultacio` | `./pages/Consultation` | Elementor oldal + működés vizsgálata |
| `/rolam` | `./pages/About` | Elementor oldal + működés vizsgálata |
| `/kapcsolat` | `./pages/Contact` | Elementor oldal + működés vizsgálata |
| `/gyik` | `./pages/FAQ` | Elementor oldal + működés vizsgálata |
| `/szolgaltatasok` | `./pages/Szolgaltatasok` | Elementor oldal + működés vizsgálata |
| `/checkout` | `./pages/Checkout` | külön funkció és jogosultság |
| `/aszf` | `./pages/legal/ASZF` | Elementor oldal + működés vizsgálata |
| `/adatkezeles` | `./pages/legal/Adatkezeles` | Elementor oldal + működés vizsgálata |
| `/impresszum` | `./pages/legal/Impresszum` | Elementor oldal + működés vizsgálata |
| `/cookie-tajekoztato` | `./pages/legal/CookieTajekoztato` | Elementor oldal + működés vizsgálata |
| `/elallas` | `./pages/legal/ElallasiTajekoztato` | Elementor oldal + működés vizsgálata |
| `/elallasi-tajekoztato` | `./pages/legal/ElallasiTajekoztato` | Elementor oldal + működés vizsgálata |
| `/fizetes-szamlazas` | `./pages/legal/FizetesSzamlazas` | Elementor oldal + működés vizsgálata |
| `/fizetes-es-szamlazas` | `./pages/legal/FizetesSzamlazas` | Elementor oldal + működés vizsgálata |
| `/panaszkezeles` | `./pages/legal/Panaszkezeles` | Elementor oldal + működés vizsgálata |
| `/tudastar` | `./pages/Tudastar` | Elementor oldal + működés vizsgálata |
| `/tudastar/:slug` | `./pages/TudasTarCikk` | dinamikus tartalom |
| `/analytics` | `./pages/AnalyticsDashboard` | külön funkció és jogosultság |
| `/portal` | `./pages/Portal` | külön funkció és jogosultság |
| `/webshop-latvanyterves-arajanlat` | `./pages/WebshopLatvanyterv` | űrlap és adatkezelés |
| `/webshop-kerdoiv` | `./pages/WebshopKerdoiv` | űrlap és adatkezelés |
| `/latvanyterves-arajanlat` | `./pages/WeboldalKerdoiv` | űrlap és adatkezelés |
| `/referenciak` | `./pages/Referenciak` | Elementor oldal + működés vizsgálata |
| `/ai-weboldal-latvanyterv` | `./pages/AIWeboldalLanding` | Elementor oldal + működés vizsgálata |
| `/ai-webshop-latvanyterv` | `./pages/AIWebshopLanding` | Elementor oldal + működés vizsgálata |
| `/ai-automatizacio-cegeknek` | `./pages/AIAutomatizacioLanding` | Elementor oldal + működés vizsgálata |
| `/ai-automatizacio-felmero` | `./pages/AIAutomatizacioFelmero` | űrlap és adatkezelés |
| `/elallas-a-szerzodestol` | `./pages/ElallasUrlap` | Elementor oldal + működés vizsgálata |
| `/esemenyek` | `./pages/Esemenyek` | Elementor oldal + működés vizsgálata |
| `/google-tanfolyamok` | `./pages/GoogleTanfolyamok` | Elementor oldal + működés vizsgálata |
| `/canva-kepzesek` | `./pages/CanvaKepzesek` | Elementor oldal + működés vizsgálata |
| `/ai-kepzesek` | `./pages/AIKepzesek` | Elementor oldal + működés vizsgálata |
| `/okostelefon-szamitogep` | `./pages/OkostelefonSzamitogep` | Elementor oldal + működés vizsgálata |
| `/weboldal-kihivas` | `./pages/WeboldalKihivas` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/google-chrome` | `./pages/courses/CourseChrome` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/google-gmail` | `./pages/courses/CourseGmail` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/google-drive` | `./pages/courses/CourseDrive` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/google-meet-naptar-fordito` | `./pages/courses/CourseMeetNaptarFordito` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/youtube-fotok-wallet` | `./pages/courses/CourseYoutubeFotokWallet` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/google-all-in` | `./pages/courses/CourseGoogleAllIn` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/canva-alapok` | `./pages/courses/CourseCanvaAlapok` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/canva-halado` | `./pages/courses/CourseCanvaHalado` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/canva-pro` | `./pages/courses/CourseCanvaPro` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/ai-otthon` | `./pages/courses/CourseAIOtthon` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/ai-alapozo` | `./pages/courses/CourseAIAlapozo` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/ai-a-munkaban` | `./pages/courses/CourseAIMunkaban` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/ai-automatizacio-cegeknek` | `./pages/courses/CourseAIAutomatizacio` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/android-iphone-tippek` | `./pages/courses/CourseTelefonTippek` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/android-iphone-alapismeretek` | `./pages/courses/CourseTelefonAlapok` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/windows-mac-alapismeretek` | `./pages/courses/CourseWindowsMac` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/okostelefon-kezeles-idosebbeknek` | `./pages/courses/CourseTelefonIdosek` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/unas-admin-alap` | `./pages/courses/CourseUnasAlap` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/unas-admin-halado` | `./pages/courses/CourseUnasHalado` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/unas-admin-teljes` | `./pages/courses/CourseUnasTeljes` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/shoprenter-admin-alap` | `./pages/courses/CourseShoprenterAlap` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/shoprenter-admin-halado` | `./pages/courses/CourseShoprenterHalado` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/shoprenter-admin-teljes` | `./pages/courses/CourseShoprenterTeljes` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/webshop-kihivas` | `./pages/courses/CourseWebshopKihivas` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/weboldal-kihivas` | `./pages/courses/CourseWeboldalKihivas` | Elementor oldal + működés vizsgálata |
| `/tanfolyamok/vallalkozoi-digitalis-alapok` | `./pages/courses/CourseVallalkozoiAlapok` | Elementor oldal + működés vizsgálata |
| `/weblap-vagy-webshop-kulonbseg` | `./pages/WeboldalVsWebshop` | Elementor oldal + működés vizsgálata |
| `*` | `PageNotFound` | Elementor oldal + működés vizsgálata |
| `/3-tanfolyam-ajanlat` | `./pages/HaromTanfolyamAjanlat` | Elementor oldal + működés vizsgálata |
| `/admin` | `AdminGuard` | külön funkció és jogosultság |
| `tanfolyamok` | `./pages/admin/AdminCourses` | Elementor oldal + működés vizsgálata |
| `naptar` | `./pages/admin/AdminCalendar` | Elementor oldal + működés vizsgálata |
| `vasarlasok` | `./pages/admin/AdminPurchases` | Elementor oldal + működés vizsgálata |
| `ugyfelek` | `./pages/admin/AdminDashboard` | Elementor oldal + működés vizsgálata |
| `automatizmusok` | `./pages/admin/AdminDashboard` | Elementor oldal + működés vizsgálata |

## Ütközések és pótlások

- Dupla útvonal: `/ai-automatizacio-cegeknek` (2 deklaráció). A React router sorrendje alapján ellenőrizni kell, melyik tartalom él.
- A ZIP React/Vite alkalmazás, közvetlenül nem WordPress téma vagy Elementor sablon.
- A képek külső URL-ekről töltődnek; a végleges változathoz médiatárba kell őket importálni és ellenőrizni a felhasználási jogot.
- A Base44 SDK, hitelesítés, adatentitások és szerverfüggvények WordPress oldali megvalósítást igényelnek.
- A fizetés, regisztráció, admin és űrlapok átvitele külön funkcionális és adatvédelmi ellenőrzést igényel.

## Base44 szerverfüggvények

- `entry`
- `entry`
- `entry`
- `entry`
- `entry`
- `entry`
- `entry`
- `entry`
- `entry`
- `entry`

## Base44 entitások

- `Course`
- `CourseOccurrence`
- `Event`
- `Lead`
- `NewsletterSubscriber`
- `Purchase`
- `User`
- `UserCourse`

## Külső képek

- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/00cc37449_canva-pro-vs-free-megeri-a-valtas-03-canva-pro-funkciok-hatter-eltavolitas-brand-kit-magi.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/061691dd9_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-04-infografika-helyi-seo-lepesei-google-profil-velemeny.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/06fc082a2_canva-pro-vs-free-megeri-a-valtas-02-canva-ingyenes-sablonok-gyujtemenye-kulonbozo-katego.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/0d81e32c9_a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak-03-milyen-eszkozt-valassz-ha-ez-a-problemad-dontesi-fa.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/0d86babde_weboldal-lavanyzterv-arajanlat-vallalkozoknak-03-latvanyterv-es-arajanlat-vizualis-irany-oldalstruktu.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/0fb8dbdb0_26-chatgpt-tartalomkeszites-vallalkozoknak-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/11cacd43b_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-02-berelt-figyelem-vs-sajat-digitalis-otthon-metaforiku.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/1535e0229_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-04-infografika-weboldal-vs-webshop-dontesi-fa-uzleti-mo.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/1cc49457c_a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak-02-kezdo-csomag-vizual-gmail-drive-canva-naptar-sheets-.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/1e3e3eeeb_google-workspace-kezedoknek-minden-amit-tudnoun-kell-04-google-workspace-kezdo-terkep-mit-mire-hasznalj.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/2a6cdeb96_canva-pro-vs-free-megeri-a-valtas-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/2e0aab41a_29-ai-es-ember-egyuttmukodes-grafika-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/2e377af38_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-04-infografika-webshop-inditas-folyamata-kerdoiv-inspir.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/39b83b3e1_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/3fb6ef25f_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-02-rossz-poszt-vs-jo-poszt-elotte-utana-olvashatosagi-p.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/4137fb685_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-04-5-ok-amiert-kell-sajat-weboldal.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/45eb510ee_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/46c46f055_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-03-google-business-profil-kartya-a-keresesi-eredmenyek-.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/4b66ef636_5-modja-ahogy-az-ai-megkonnyi-a-mindennapjaidat-04-infografika-5-terulet-ahol-az-ai-segit-szovegiras-ug.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5715abf61_mi-az-a-chatgpt-es-hogyan-segithet-vallalkozasodban-04-infografika-chatgpt-hasznalati-teruletek-kisvallalko.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5ab88f055_30-google-eszkozok-vallalkozoknak-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5c114d8f3_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-03-dontesi-fa-weboldal-vagy-webshop-uzleti-modell-alapj.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/5ddcff44c_ai-vs-emberek-mitol-felsz-es-miert-nem-kell-04-infografika-3-dolog-amiben-az-ai-segit-3-dolog-amibe.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/66d6be1db_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/70ae83df9_google-workspace-kezedoknek-minden-amit-tudnoun-kell-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/7170c19e7_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-03-5-ok-amiert-kell-sajat-weboldal-ikonok.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/71f9f9bd0_31-digitalis-iroda-csapateszkozok-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/7296574de_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-03-kezdo-webshopos-hibak-ikonokkal-tul-sok-valasztas-ke.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/8d5a390a5_19-ai-email-marketing-tartalomkeszites-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/91db0916f_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-03-webshop-kerdoiv-es-latvanyterv-strukturalt-folyamat-.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/936b81fd9_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-04-webshop-inditas-7-alaplepesben.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/99329b3a5_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-02-vevoi-ut-terkep-erkezes-bizalom-termek-kosar-fizetes.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/9e3f09d96_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-02-webshop-tervezes-platform-termekek-fizetes-dizajn-do.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/a4ab1dce6_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/b2a56c1e1_okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/b574b1624_25-ai-napi-feladatok-otletek-grafika-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/b61ea0db9_weboldal-lavanyzterv-arajanlat-vallalkozoknak-04-infografika-latvanyterves-arajanlat-folyamata-kerdoi.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/bb110d510_weboldal-lavanyzterv-arajanlat-vallalkozoknak-02-weboldal-projekt-kezdete-kerdoiv-latvanyterv-arajanl.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/bfe860552_20-vallalkozoi-feladattervezes-digitalis-eszkozok-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/c1d32de1c_hogyan-automatizald-az-ugyfelkezelesed-ai-val-02-automatizalasi-folyamatok-feliratkozas-visszaigazola.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/c4603c221_28-ai-feladat-asszisztens-munkafolyamat-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/c5b65d5e6_google-workspace-kezedoknek-minden-amit-tudnoun-kell-03-kaoszbol-rendszer-elotte-utana-vizual-bal-oldalon-ka.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/d0765d8c3_21-chatgpt-vallalkozoknak-attekinto-grafika-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/e3be903c2_jelszovezetes-biztonsag-adatmentes-amit-minden-vallalkozonak-tudnia-kell-01-borito.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/e9f33d14e_weboldal-lavanyzterv-arajanlat-vallalkozoknak-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/e9fdee09c_digitalis-alapok-vallalkozoknak-hol-kezd-el-ha-mindentol-felsz-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/ec583a50d_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-01-borito.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/ee97f08f9_17-ai-crm-ugyfelkezeles-iranyitopult-fekvo.png
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/f4b2457f9_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-02-helyi-seo-fogalma-terkep-es-tu-weboldal-es-google-ta.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/f7552fea7_hogyan-automatizald-az-ugyfelkezelesed-ai-val-04-infografika-ugyfelkezeles-automatizalasi-lepesek-fog.jpg
- https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352/f8ed4248f_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-02-weboldal-vs-webshop-osszehasonlitas-bemutatkozo-olda.jpg
- https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200
- https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800
- https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80
- https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80
- https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800
- https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200
- https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80
- https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800
- https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80
- https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=80
- https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80
- https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800
- https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80
- https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900
- https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80
- https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800
- https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80
- https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80
- https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80
- https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800
- https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&q=80
- https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800
- https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80
- https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80
- https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80
- https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800
- https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80
- https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800
- https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200
- https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800
- https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800
- https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=900
- https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80
- https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800
- https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500&q=80
- https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80
- https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80
- https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1800
- https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80
- https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80
- https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80
- https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1400&q=80
- https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600
- https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80
- https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800
- https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80
- https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80
- https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80
- https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80
- https://images.unsplash.com/photo-1545235617-7a424c1a60cc?w=1200&q=80
- https://images.unsplash.com/photo-1545235617-7a424c1a60cc?w=600&q=80
- https://images.unsplash.com/photo-1547658719-da2b51169166?w=1400&q=80
- https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80
- https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800
- https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80
- https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800
- https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&q=80
- https://images.unsplash.com/photo-1551434678-e076c223a692?w=600
- https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80
- https://images.unsplash.com/photo-1553861542-15283bc1bcd2?w=600&q=80
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80
- https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900
- https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80
- https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80
- https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80
- https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800
- https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80
- https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200
- https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800
- https://images.unsplash.com/photo-1560472355-536de3962603?w=600
- https://images.unsplash.com/photo-1560472355-536de3962603?w=600&q=80
- https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200
- https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800
- https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80
- https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&q=80
- https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80
- https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80
- https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800
- https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&q=80
- https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200&q=80
- https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80
- https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600
- https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80
- https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=1200
- https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=500&q=80
- https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800
- https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800&q=80
- https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=900
- https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80
- https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=800&q=80
- https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=600&q=80
- https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80
- https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?w=600&q=80
- https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&q=80
- https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800
- https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800
- https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80
- https://images.unsplash.com/photo-1620287341401-e2945a4b9daa?w=600&q=80
- https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200
- https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80
- https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800
- https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80
- https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200
- https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&q=80
- https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800
- https://images.unsplash.com/photo-1626785774573-4b9f6f0a1f0a?w=800
- https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=600&q=80
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1400&q=80
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80
- https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900
- https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80
- https://images.unsplash.com/photo-1678227547309-f25998d4fc86?w=600&q=80
- https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=600&q=80
- https://images.unsplash.com/photo-1716558057044-72f92e6a5654?w=600&q=80
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/015ed3520_ChatGPTImage2026jun2222_00_56.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/084c21b6d_Kepernyofoto2026-06-12-31131.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/106eb4549_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/112da4cc2_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/14c046711_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/26998f87e_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/27d9a3d92_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/2950077fa_Kepernyofoto2026-06-12-31155.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/31cf03588_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/380baa3dd_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/3e0693493_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/52c6d902f_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/593566e43_Kepernyofoto2026-06-12-31659.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/5ac040aa8_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/5f621051b_ChatGPTImage2026jun2222_01_12.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/64b4a6184_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/6c948dba1_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/722e5f1f5_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/73ebd2aac_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/75d270b50_ChatGPTImage2026maj1922_51_34.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9c46829a5_ChatGPTImage2026jun2222_01_22.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9fd1fe8fa_Kepernyofoto2026-06-12-31447.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/a52338d30_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/b077b0aec_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/bbed7a71e_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/c42799fc4_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/d000b828d_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/d8ebaf2b0_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/dcbe17e59_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/df3658652_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/e948d4eea_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/edd30c0f4_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/ee012a1af_generated_image.png
- https://media.base44.com/images/public/69fafd4eb57d3861ab537352/f455c53b7_Kepernyofoto2026-06-12-31408.png
