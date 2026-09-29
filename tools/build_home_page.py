#!/usr/bin/env python3
"""Build the first nine ordered home sections as native Elementor elements.

Content and design tokens are taken from the Base44 export. Interactive source
behaviour (course expansion, hover motion, forms, cart) is deliberately tracked
separately; this template is a visual/content migration work in progress.
"""
import json
from pathlib import Path

from build_home_hero import box, button, container, heading, size, template, text, widget

OUT = Path(__file__).resolve().parents[1] / "elementor" / "dtt-home-page-wip.json"
INK, MUTED, ORANGE, PURPLE = "#171226", "#62576B", "#F97316", "#7C3AED"


def section(background, children, width=1200, align="flex-start"):
    return container({
        "content_width": "boxed", "boxed_width": size(width),
        "background_background": "classic", "background_color": background,
        "flex_direction": "column", "flex_align_items": align,
        "flex_gap": {"column": "16", "row": "16", "unit": "px"},
        "padding": box(80, 24, 80, 24), "padding_mobile": box(64, 16, 64, 16),
    }, children)


def row(cards, columns, gap=20):
    return container({
        "flex_direction": "row", "flex_wrap": "wrap", "width": size(100, "%"),
        "flex_gap": {"column": str(gap), "row": str(gap), "unit": "px"},
    }, [container({"width": size((100 / columns) - 2, "%"),
                   "width_tablet": size(48 if columns > 2 else 100, "%"),
                   "width_mobile": size(100, "%")}, children)
        for children in cards])


def card_heading(title, url=None, color=INK, font=18):
    extra = {"link": {"url": url}} if url else {}
    return heading(title, "h3", color, font, "700", **extra)


def kicker(label):
    return heading(label.upper(), "div", ORANGE, 14, "700")


def intro(label, title, subtitle=None, font=36):
    items = [kicker(label), heading(title, "h2", INK, font, "900",
                                    typography_font_size_mobile=size(30))]
    if subtitle:
        items.append(text(subtitle, MUTED, 17))
    return items


def simple_card(title, desc, url, accent, background="#FFFFFF", icon="", font=18):
    content = []
    if icon:
        content.append(heading(icon, "div", accent, 28, "700"))
    content += [card_heading(title, url, INK, font), text(desc, MUTED, 15)]
    if url:
        content.append(heading("Tovább →", "span", accent, 14, "700",
                               link={"url": url}))
    return container({"background_background": "classic", "background_color": background,
                      "border_border": "solid", "border_color": "#E8DED3",
                      "border_width": box(1, 1, 1, 1),
                      "border_radius": box(16, 16, 16, 16),
                      "padding": box(24, 24, 24, 24), "flex_direction": "column",
                      "flex_gap": {"column": "10", "row": "10", "unit": "px"}}, content)


# 3 – Problems and answers: exactly six pairs in source order.
problems = [
    ("Van weboldalad, de nem tudod kezelni?", "Megtanítjuk kezelni - lépésről lépésre, türelmesen.", "🌐", "#FFF7ED"),
    ("Szeretnél webshopot, de félsz a technikai részektől?", "Elkészítjük és betanítjuk az adminfelületet is.", "🛒", "#FAF5FF"),
    ("Mindenki szakzsargonban magyaráz, és te csak bólogatsz?", "Mi emberi nyelven magyarázunk - mindig, minden témában.", "💬", "#F0FDFA"),
    ("Használnád a Google-t, Canva-t vagy AI-t, de minden bonyolultnak tűnik?", "Google, Canva és AI tanfolyamok érthetően, kezdőknek is.", "✨", "#FFF1F2"),
    ("Elkészült a weboldalad, de senki nem tanított meg kezelni?", "Nálunk az átadás oktatással együtt történik - mindig.", "🎓", "#F0F9FF"),
    ("Cégvezetőként érzed, hogy az AI-t kellene használnod, de nem tudod, hol kezdd?", "AI audit, rendszertervezés és bevezetés - érthetően, cégeknek.", "🤖", "#F5F3FF"),
]
problem_cards = []
for question, answer, icon, bg in problems:
    problem_cards.append([container({"background_background": "classic", "background_color": bg,
                                     "border_border": "solid", "border_color": "#E8DED3",
                                     "border_width": box(1, 1, 1, 1),
                                     "border_radius": box(16, 16, 16, 16),
                                     "padding": box(22, 24, 22, 24), "flex_direction": "column"}, [
        heading(icon, "div", ORANGE, 25, "700"), text(question, MUTED, 14),
        heading(answer, "div", INK, 15, "600")])])
template["content"].append(section("#F7F2EA", intro("Felismered magad?", "Ismerős valamelyik?") + [
    row(problem_cards, 2, 16),
    text('„Nem vagy lemaradva. Csak eddig nem volt, aki érthetően végigvezetett volna.”', MUTED, 16),
    button("Segítséget kérek", "/konzultacio", ORANGE),
], 1000, "center"))

# 4 – Three pillars.
pillars = [
    ("🛠️", "Fejlesztünk", "Weboldalt és webshopot készítünk WordPress, UNAS, Shoprenter és WooCommerce rendszereken. AI automatizációs megoldásokat is tervezünk és kivitelezünk.", "Megnézem a szolgáltatásokat", "/szolgaltatasok", ORANGE),
    ("🎓", "Tanítunk", "Google, Canva, AI, okostelefon és webshop tanfolyamok - érthetően, türelmesen, lépésről lépésre. Nem szakzsargonban, hanem emberi nyelven.", "Megnézem a tanfolyamokat", "/tanfolyamok", PURPLE),
    ("🤝", "Támogatunk", "Egyéni konzultáció, adminfelület-betanítás, vállalkozói digitális segítség. Nem hagyunk magadra a rendszerrel.", "Konzultációt kérek", "/konzultacio", "#059669"),
]
pillar_cards = []
for icon, title, desc, cta, url, color in pillars:
    pillar_cards.append([container({"background_background": "classic", "background_color": "#FFFFFF",
                                    "border_border": "solid", "border_color": color,
                                    "border_width": box(2, 2, 2, 2),
                                    "border_radius": box(16, 16, 16, 16),
                                    "padding": box(32, 32, 32, 32), "flex_direction": "column"}, [
        heading(icon, "div", color, 28), heading(title, "h3", INK, 24, "900"),
        text(desc, "#51495D", 17),
        heading(cta + " →", "span", color, 14, "600", link={"url": url})])])
template["content"].append(section("#FAFAFF", intro(
    "Amit kínálunk", "Fejlesztünk. Tanítunk. Támogatunk.",
    "3 fő irány, amelyeken keresztül megtalálod a számodra legjobb utat.", 48) + [
    row(pillar_cards, 3, 24)], 1200, "center"))

# 5 – Featured courses: six initially visible cards, same as the source.
courses = [
    ("Google-alapok", "Gmail, Drive, Meet, Naptár – egy helyen, érthetően.", "Kezdő", "~6 óra", "/google-alapok", "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=500&q=80", "#3A7BF7"),
    ("Canva képzések", "Készíts látványos grafikákat és posztokat könnyedén.", "Kezdő", "~4 óra", "/canva", "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&q=80", "#18BFD6"),
    ("Számítógépes alapok", "Fájlkezelés, beállítások, internet – a magabiztos géphasználat.", "Kezdő", "~5 óra", "/szamitogepes-alapok", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80", "#1E6FD9"),
    ("iOS / Android alapok", "Legyél magabiztos telefonod használatában.", "Kezdő", "~3 óra", "/ios-android", "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80", "#1E6FD9"),
    ("AI alapozás kezdőknek", "Érthető bevezetés az AI világába – félelem nélkül.", "Kezdő", "~3 óra", "/ai-alapozas", "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80", "#6B35D8"),
    ("AI a munkában", "Gyakorlati AI e-mailekhez, szövegekhez és munkafolyamatokhoz.", "Haladó", "~4 óra", "/ai-a-munkaban", "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&q=80", "#9B5CFF"),
]
course_cards = []
for title, desc, level, duration, url, image, color in courses:
    course_cards.append([container({"background_background": "classic", "background_color": "#FFFFFF",
                                    "border_border": "solid", "border_color": "#E8DED3",
                                    "border_width": box(1, 1, 1, 1),
                                    "border_radius": box(24, 24, 24, 24),
                                    "overflow": "hidden", "flex_direction": "column"}, [
        container({"min_height": size(160), "background_background": "classic",
                   "background_image": {"url": image, "id": ""},
                   "background_position": "center center", "background_size": "cover"}, []),
        container({"flex_direction": "column", "padding": box(20, 20, 20, 20)}, [
            heading(level + " · " + duration, "span", color, 12, "700"),
            card_heading(title, url), text(desc, MUTED, 14),
            heading("Részletek →", "span", color, 14, "700", link={"url": url})])])])
template["content"].append(section("#F7F2EA", [
    kicker("Tanfolyamok"), heading("Válaszd ki,", "h2", "#3B1E54", 48, "900"),
    heading("miben szeretnél fejlődni.", "div", MUTED, 30, "300"),
    button("Összes tanfolyam", "/tanfolyamok", PURPLE),
    row(course_cards, 3, 24),
    button("További 3 tanfolyam", "/tanfolyamok", ORANGE),
]))

# 6 – Audiences.
audiences = [
    ("🙋", "Teljesen kezdők", "Még a digitális alapoknál tartasz? Türelmesen, lépésről lépésre segítünk.", "#7C3AED"),
    ("🔄", "Újrakezdők", "Lemaradtál? Bizonytalannak érzed magad az új rendszerekben? Rendbe tesszük.", "#A855F7"),
    ("👴", "Idősebb felhasználók", "Telefon, Gmail, Google Drive, videóhívás - végre magabiztosan.", "#6366F1"),
    ("🏪", "Kisvállalkozók", "Weboldal, webshop, Canva, Google, AI - egy helyen, érthetően.", ORANGE),
    ("🚀", "Induló vállalkozók", "Most építed a digitális jelenlétedet? Segítünk az elejétől.", "#FB923C"),
    ("🎨", "Alkotók, kézművesek", "Jó vagy abban, amit csinálsz. Mi segítünk megmutatni a neten.", "#EC4899"),
    ("🛒", "Webshopot indítók", "Nem csak a webshopot készítjük el - az adminfelületet is megtanítjuk.", "#14B8A6"),
    ("🤖", "AI-ban gondolkodó cégek", "Weboldal, webshop, Google eszközök oktatása, AI automatizáció, rendszertervezés - cégeknek komplex digitális megoldások.", "#8B5CF6"),
]
audience_cards = []
for icon, title, desc, accent in audiences:
    audience_cards.append([container({"background_background": "classic", "background_color": "#FAFAFF",
                                      "border_border": "solid", "border_color": accent,
                                      "border_width": box(4, 1, 1, 1),
                                      "border_radius": box(16, 16, 16, 16),
                                      "padding": box(28, 28, 28, 28), "flex_direction": "column"}, [
        heading(icon, "div", accent, 30), card_heading(title, font=16),
        text(desc, MUTED, 14)])])
template["content"].append(section("#FFFFFF", intro(
    "Célcsoportok", "Kinek szól a Digitális TudásTér?",
    "Ha az alábbi csoportok valamelyikébe tartozol, jó helyen jársz.") + [
    row(audience_cards, 4, 16)]))

# 7 – AI cards.
ai_cards = [
    ("AI alapozás kezdőknek", "Érthető bevezetés azoknak, akik szeretnék megérteni, mire jó az AI.", "/ai-alapozas", "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80", False),
    ("AI a munkában", "Gyakorlati AI használat e-mailekhez, szövegekhez és munkafolyamatokhoz.", "/ai-a-munkaban", "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80", False),
    ("AI otthon", "AI a mindennapokban: receptek, tervezés, tanulás és otthoni szervezés.", "/ai-otthon", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80", False),
    ("AI automatizáció cégeknek", "Üzleti lehetőség cégeknek: folyamatok áttekintése és AI-alapú fejlesztés.", "/ai-automatizacio-cegeknek", "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80", True),
]
ai_elements = []
for title, desc, url, image, premium in ai_cards:
    bg = "#3B1E54" if premium else "#FFFFFF"
    fg = "#FFFFFF" if premium else INK
    ai_elements.append([container({"background_background": "classic", "background_color": bg,
                                   "border_border": "solid", "border_color": "#E8DED3",
                                   "border_width": box(1, 1, 1, 1),
                                   "border_radius": box(24, 24, 24, 24),
                                   "overflow": "hidden", "flex_direction": "column"}, [
        container({"min_height": size(176), "background_background": "classic",
                   "background_image": {"url": image, "id": ""},
                   "background_position": "center center", "background_size": "cover"}, []),
        container({"padding": box(20, 20, 20, 20), "flex_direction": "column"}, [
            *([heading("Prémium", "span", ORANGE, 12)] if premium else []),
            card_heading(title, url, fg), text(desc, "#FFFFFFB3" if premium else MUTED, 14),
            heading("Tovább →", "span", ORANGE, 14, "700", link={"url": url})])])])
template["content"].append(section("#FFFFFF", [
    kicker("AI képzések"), heading("AI érthetően –", "h2", "#3B1E54", 48, "900"),
    heading("otthonra, munkába és vállalkozásoknak.", "div", MUTED, 24, "300"),
    row(ai_elements, 4, 20),
]))

# 8 – Business cards.
business = [
    ("Google eszközök vállalati oktatása", "Gmail, Drive, Meet, Naptár, Forms - munkatársak betanítása, csoportos képzés is lehetséges.", "/google-tanfolyamok", "#4285F4", "🌐"),
    ("Céges weboldal és webshop", "Vállalkozásodnak weboldal vagy webshop - adminfelület betanítással és utókövetéssel.", "/weboldal-keszites", ORANGE, "🏢"),
    ("AI automatizáció cégeknek", "Audit, folyamattervezés, bevezetés és betanítás - ahol az AI valóban időt és pénzt spórol.", "/ai-automatizacio-cegeknek", PURPLE, "🤖"),
]
template["content"].append(section("#FFFFFF", intro(
    "Cégeknek", "Komplex digitális megoldások vállalkozásoknak",
    "Nemcsak egyéneknek segítünk - cégeknek is komplex digitális fejlesztést, oktatást és automatizációt kínálunk.") + [
    row([[simple_card(title, desc, url, accent, icon=icon)] for title, desc, url, accent, icon in business], 3, 24)], 1152))

# 9 – Website and webshop services.
services = [
    ("Bemutatkozó weboldal", "Egyszerű, elegáns weboldal, ami bemutatja, mit kínálsz.", "🌐"),
    ("Szolgáltatói weboldal", "Részletes szolgáltatás-bemutató, ami bizalmat épít.", "📄"),
    ("Webshopindítás", "Online áruház, amivel elindulhatsz az értékesítésben.", "🛒"),
    ("Landing page kampányhoz", "Konverzióra optimalizált egyoldalas kampányfelület.", "📣"),
    ("Weboldal / webshop felújítás", "Meglévő oldalad korszerűsítése és optimalizálása.", "🔄"),
    ("Marketing csomagok", "Havi marketing keretek - egyedi stratégia, hirdetéskezelés, kreatív és automatizáció.", "📣"),
]
service_cards = [[simple_card(title, desc, "/marketing-csomagok" if i == 5 else None,
                              PURPLE, "#FFF9F3", icon)]
                 for i, (title, desc, icon) in enumerate(services)]
template["content"].append(section("#FAF8FC", [
    heading("Ha nem csak megtanulnád, hanem szeretnéd, hogy elkészüljön, abban is tudok segíteni.",
            "h2", INK, 36, "900", typography_font_size_mobile=size(30)),
    text("Weboldal- és webshopkészítési szolgáltatások kisvállalkozóknak.", MUTED, 17),
    row(service_cards, 3, 20),
    container({"flex_direction": "row", "flex_wrap": "wrap",
               "flex_gap": {"column": "16", "row": "16", "unit": "px"}}, [
        button("Weboldalt szeretnék", "/weboldal-keszites", ORANGE),
        button("Webshopot szeretnék", "/webshop-keszites", PURPLE)]),
]))

# Insert the rich showcase at its original position after the three pillars.
showcase_left = container({"width": size(50, "%"), "width_tablet": size(100, "%"),
                           "flex_direction": "column"}, [
    kicker("Minden egy helyen"),
    heading("A digitális világ érthetően", "h2", "#FFFFFF", 36, "900"),
    text("Weboldal, webshop, Google, Canva, AI - mindegyik külön művészetnek tűnhet. De ha valaki türelmesen elmagyarázza, hirtelen minden összekattan. Mi az a valaki.", "#FFFFFFA6", 18),
    *[heading("✓ " + label, "div", "#FFFFFFCC", 16, "500") for label in (
        "Weboldal és webshop, amit megértesz", "Google és Canva, amit használsz",
        "AI, ami tényleg időt spórol")],
    button("Tanfolyamokat megnézem", "/tanfolyamok", ORANGE),
])
showcase_right = container({"width": size(48, "%"), "width_tablet": size(100, "%"),
                            "hide_mobile": "hidden", "min_height": size(440),
                            "flex_direction": "row", "flex_align_items": "flex-end"}, [
    container({"width": size(70, "%"), "min_height": size(330),
               "background_background": "classic", "background_color": "#201432",
               "border_border": "solid", "border_color": "#FFFFFF33",
               "border_width": box(1, 1, 1, 1), "border_radius": box(16, 16, 16, 16),
               "overflow": "hidden", "flex_direction": "column"}, [
        heading("● ● ●  digitalistudaster.hu", "div", "#FFFFFFA6", 12, "500"),
        container({"min_height": size(260), "background_background": "classic",
                   "background_image": {"url": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80", "id": ""},
                   "background_position": "center center", "background_size": "cover"}, []),
    ]),
    container({"width": size(30, "%"), "min_height": size(225),
               "background_background": "classic", "background_color": "#0D0517",
               "border_border": "solid", "border_color": "#FFFFFF33",
               "border_width": box(3, 3, 3, 3), "border_radius": box(32, 32, 32, 32),
               "overflow": "hidden", "flex_direction": "column"}, [
        container({"min_height": size(200), "background_background": "classic",
                   "background_image": {"url": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80", "id": ""},
                   "background_position": "center center", "background_size": "cover"}, []),
    ]),
])
showcase = container({"content_width": "boxed", "boxed_width": size(1152),
                      "background_background": "gradient", "background_color": "#0D0517",
                      "background_color_b": "#1A0A2E", "background_gradient_angle": size(160, "deg"),
                      "padding": box(100, 24, 100, 24), "flex_direction": "row",
                      "flex_direction_tablet": "column", "flex_align_items": "center",
                      "flex_gap": {"column": "64", "row": "40", "unit": "px"}}, [
    showcase_left, showcase_right,
])
template["content"].insert(4, showcase)

# The premium AI section follows the four AI course cards.
ai_steps = [
    ("🔍", "Audit", "Megvizsgáljuk, hol automatizálható a munkád"),
    ("🗺️", "Rendszertervezés", "Megmutatjuk, milyen AI-megoldás illik a cégedhez"),
    ("⚙️", "Kivitelezés", "Bevezetjük, beállítjuk, betanítjuk"),
]
ai_highlight = container({"content_width": "boxed", "boxed_width": size(1152),
                          "background_background": "gradient", "background_color": "#0D0517",
                          "background_color_b": "#2D1060", "background_gradient_angle": size(135, "deg"),
                          "padding": box(80, 24, 80, 24), "flex_direction": "column",
                          "flex_align_items": "center"}, [
    kicker("Prémium szolgáltatás"),
    heading("AI automatizáció cégeknek", "h2", "#FFFFFF", 48, "900",
            typography_font_size_mobile=size(34)),
    text("Nem az a kérdés, hogy kell-e AI a cégedbe. Hanem az, hogy hol veszítesz most időt, pénzt és figyelmet feleslegesen.", "#FFFFFFA6", 19),
    row([[container({"background_background": "classic", "background_color": "#FFFFFF10",
                     "border_border": "solid", "border_color": "#FFFFFF30",
                     "border_width": box(1, 1, 1, 1),
                     "border_radius": box(16, 16, 16, 16),
                     "padding": box(28, 28, 28, 28), "flex_direction": "column",
                     "flex_align_items": "center"}, [
          heading(icon, "div", ORANGE, 28),
          heading(title, "h3", "#FFFFFF", 20),
          text(desc, "#FFFFFF99", 15)])]
         for icon, title, desc in ai_steps], 3, 24),
    container({"flex_direction": "row", "flex_wrap": "wrap",
               "flex_gap": {"column": "16", "row": "16", "unit": "px"}}, [
        button("AI felmérést kérek", "/ai-automatizacio-felmero", ORANGE),
        button("Megnézem, mire való", "/ai-automatizacio-cegeknek", PURPLE)]),
])
template["content"].insert(8, ai_highlight)

# Monthly marketing offer follows the web services section.
marketing_packages = [("Start", "99.000", "#0EA5E9"),
                      ("Növekedés", "199.000", PURPLE),
                      ("Pro", "299.000", ORANGE),
                      ("Business", "599.000", "#059669")]
marketing_left = container({"width": size(52, "%"), "width_mobile": size(100, "%"),
                            "flex_direction": "column"}, [
    kicker("Havi marketing csomagok"),
    heading("Marketing rendszer a vállalkozásod növekedéséhez", "h2", "#3B1E54", 32, "900"),
    text("A csomagok havi marketing keretet jelentenek - konzultáció alapján döntjük el, mennyi menjen hirdetési költésre és mennyi jusson a kampánykezelésre, kreatívokra, szövegírásra és automatizációra.", MUTED, 16),
    *[heading("✓ " + item, "div", INK, 14, "500") for item in (
        "Egyedi stratégia, nem sablon", "Mérhető, átlátható kampányok",
        "Hirdetési költség és marketingmunka aránya egyedileg",
        "Kreatív, szöveg és automatizáció támogatás")],
    button("Csomagok megtekintése", "/marketing-csomagok", ORANGE),
])
marketing_right = container({"width": size(44, "%"), "width_mobile": size(100, "%"),
                             "flex_direction": "row", "flex_wrap": "wrap",
                             "flex_gap": {"column": "16", "row": "16", "unit": "px"}}, [
    container({"width": size(46, "%"), "background_background": "classic",
               "background_color": "#1A0D35" if name == "Pro" else "#FFFFFF",
               "border_border": "solid", "border_color": color,
               "border_width": box(2 if name == "Pro" else 1, 2 if name == "Pro" else 1,
                                   2 if name == "Pro" else 1, 2 if name == "Pro" else 1),
               "border_radius": box(16, 16, 16, 16),
               "padding": box(16, 16, 16, 16), "flex_direction": "column",
               "flex_align_items": "center"}, [
        heading(name, "h3", "#FFFFFFB3" if name == "Pro" else MUTED, 13, "600"),
        heading(price + " Ft", "div", ORANGE if name == "Pro" else INK, 18, "900"),
        heading("/ hó", "span", MUTED, 12, "400")])
    for name, price, color in marketing_packages])
template["content"].append(section("#FAF8FC", [
    container({"flex_direction": "row", "flex_direction_mobile": "column",
               "flex_gap": {"column": "40", "row": "32", "unit": "px"}}, [
        marketing_left, marketing_right])], 1000))

# 12 – Nine reference cards. The live site animates these in a marquee.
references = [
    ("BudapestVirágküldés24", "Virágküldő webshop", "https://www.budapestviragkuldes24.hu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png"),
    ("PaGaDesign", "Ékszer webshop", "https://www.pagadesign.hu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/084c21b6d_Kepernyofoto2026-06-12-31131.png"),
    ("R.A.I.", "Oktatási weboldal", "https://www.rai.hu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/2950077fa_Kepernyofoto2026-06-12-31155.png"),
    ("H-T", "Higiéniai webshop", "https://www.h-t.hu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png"),
    ("Roland Toys", "Könyves webshop", "https://www.roland-toys.eu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/593566e43_Kepernyofoto2026-06-12-31659.png"),
    ("7S Hair", "Szalonkellék webshop", "https://www.7shair.com", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png"),
    ("HomokképShop", "Gyerekjáték webshop", "https://homokkepshop.hu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/f455c53b7_Kepernyofoto2026-06-12-31408.png"),
    ("higiM.hu", "Higiéniai webshop", "https://www.higim.hu", "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9fd1fe8fa_Kepernyofoto2026-06-12-31447.png"),
    ("Francy", "Parfüm webshop", "https://www.francy.hu", "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80"),
]
reference_cards = []
for name, category, url, image in references:
    reference_cards.append([container({"background_background": "classic", "background_color": "#140A28",
                                       "border_radius": box(16, 16, 16, 16),
                                       "overflow": "hidden", "flex_direction": "column"}, [
        heading("● ● ●  " + url.replace("https://www.", "").replace("https://", ""),
                "div", "#FFFFFFA6", 10, "500"),
        container({"min_height": size(176), "background_background": "classic",
                   "background_image": {"url": image, "id": ""},
                   "background_position": "center top", "background_size": "cover"}, []),
        container({"padding": box(12, 16, 12, 16), "flex_direction": "column"}, [
            heading(name, "h3", "#FFFFFF", 14, "700",
                    link={"url": url, "is_external": "on"}),
            heading(category, "span", "#FFFFFFB3", 11, "600")])])])
template["content"].append(section("#FAFAFF", [
    kicker("✦ Elkészült projektek"),
    heading("Referenciák, amelyek már életre keltek", "h2", INK, 36, "900"),
    text("Weboldalak és webshopok, ahol az ötletből működő, szerethető online jelenlét lett.", MUTED, 16),
    row(reference_cards, 3, 20),
    button("Összes referencia megtekintése", "/referenciak", ORANGE),
], 1200, "center"))

# 13 – Five source testimonials (the unused RatingForm is not rendered by React).
reviews = [
    ("Takács Kornélia", "A Google gyorstalpaló nagyszerű lehetőséget adott új ismeretek megszerzésére. Ajánlom mindazoknak a felhasználóknak, akik szeretnék megismerni az alkalmazásokat, illetve azoknak is, akik át szeretnék ismételni a használatukat."),
    ("Szeghőné Gábor Valéria", "Nagyon örültem a Google gyorstalpaló tanfolyamnak. Sok dolog a helyére került, most már bátrabban és magabiztosabban használom a rendszert."),
    ("Kusz Mária, 67 éves", "Balázs türelmes informatikai előadó, minden műveletet alapos részletességgel magyaráz el. Jó szívvel ajánlom minden korosztályban, minden tanulni vágyónak."),
    ("Bolgár Ágnes", "Hihetetlenül hasznos volt számomra a tanfolyam! Bár napi szinten használom a Google szolgáltatásait, a képzés során rengeteg új funkcióval és praktikus tippel ismerkedtem meg, amelyek jelentősen megkönnyítik a munkámat és a magánéleti szervezést is. Balázs felkészült, segítőkész és érthetően magyaráz, minden kérdésre türelmesen válaszolt. Az anyag felépítése logikus, a példák pedig azonnal alkalmazhatók a gyakorlatban. Mindenkinek ajánlom, aki szeretné kihasználni a Google-ben rejlő lehetőségeket - akár teljesen kezdő, akár haladó felhasználóként!"),
    ("Fehér Zoltánné Éva", "Köszönöm szépen, hogy idődet és tudásodat adtad nekünk, hogy tanítottál bennünket, hogyan használjuk egyszerűbben, könnyebben a programokat. A tanításod által fejlődtem én is, hiszen megmutattál sok olyan dolgot, amit nem tudtam."),
]
review_cards = []
for name, quote in reviews:
    review_cards.append([container({"background_background": "classic", "background_color": "#FFFFFF",
                                    "border_border": "solid", "border_color": "#E8DED3",
                                    "border_width": box(1, 1, 1, 1),
                                    "border_radius": box(16, 16, 16, 16),
                                    "padding": box(28, 28, 28, 28), "flex_direction": "column"}, [
        heading("★★★★★", "div", "#FBBC04", 20, "700"),
        text(quote, INK, 15), heading(name, "div", INK, 14, "600")])])
template["content"].append(section("#F7F2EA", [
    kicker("Visszajelzések"), heading("Rólunk mondták", "h2", INK, 36, "900"),
    text("Ők már megtapasztalták, hogy a digitális világ érthetőbb, mint elsőre tűnik.", MUTED, 16),
    heading("★★★★★  5.0 · 5 értékelés", "div", INK, 16, "600"),
    row(review_cards, 3, 20),
], 1152, "center"))

# 14 – Founder portrait and the exact benefit list.
about_advantages = [
    "Nem informatikai szaknyelven magyaráz",
    "Gyakorlati, azonnal használható tudást ad",
    "Kezdőknek is érthető, vállalkozóknak is hasznos",
    "AI témákban óvatos, érthető és gyakorlati szemléletet képvisel",
    "Tanulásból akár konkrét megvalósításba is tovább lehet lépni",
    "Nem hype-ot árul, hanem valódi digitális segítséget",
]
about_left = container({"width": size(48, "%"), "width_tablet": size(100, "%"),
                        "flex_direction": "column"}, [
    kicker("Rólam"), heading("Bartos", "h2", "#FFFFFF", 56, "900"),
    heading("Balázs", "div", ORANGE, 56, "900"),
    heading("vagyok.", "div", "#FFFFFF99", 24, "300"),
    text("Évek óta vállalkozások online jelenlétével, weboldalakkal, webshopokkal, tartalommal és digitális rendszerekkel foglalkozom. A Digitális TudásTér azért jött létre, hogy ezt a gyakorlati tudást érthető, tanulható formában adjam tovább.", "#FFFFFFB3", 18),
    button("Ismerj meg közelebbről", "/rolam", ORANGE),
])
about_right = container({"width": size(48, "%"), "width_tablet": size(100, "%"),
                         "flex_direction": "column"}, [
    widget("image", {"image": {"url": "https://media.base44.com/images/public/69fafd4eb57d3861ab537352/75d270b50_ChatGPTImage2026maj1922_51_34.png", "id": ""},
                     "image_size": "full", "_border_radius": box(20, 20, 20, 20)}),
    row([[container({"background_background": "classic", "background_color": "#FFFFFF14",
                     "border_border": "solid", "border_color": "#FFFFFF1A",
                     "border_width": box(1, 1, 1, 1),
                     "border_radius": box(16, 16, 16, 16),
                     "padding": box(16, 16, 16, 16)}, [
        heading("✓ " + label, "div", "#FFFFFFCC", 14, "500")])]
         for label in about_advantages], 2, 12),
])
template["content"].append(container({
    "content_width": "boxed", "boxed_width": size(1200),
    "background_background": "classic", "background_color": INK,
    "padding": box(100, 24, 100, 24), "flex_direction": "row",
    "flex_direction_tablet": "column", "flex_align_items": "center",
    "flex_gap": {"column": "64", "row": "40", "unit": "px"},
}, [about_left, about_right]))

template["title"] = "DTT – Kezdőlap (migrációs munkaváltozat)"
OUT.write_text(json.dumps(template, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"{OUT}: {len(template['content'])} ordered root sections")
