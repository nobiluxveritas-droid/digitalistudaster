#!/usr/bin/env python3
"""Build an editable Elementor template for the Base44 home hero.

The source values below were transcribed from src/components/home/HeroSection.jsx
and HeroImageGrid.jsx in the 2026-09-29 Base44 export. No React HTML widget is used.
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "elementor" / "dtt-home-hero.json"
counter = 0


def identifier():
    global counter
    counter += 1
    return f"d{counter:07x}"


def box(top, right, bottom, left):
    return {"unit": "px", "top": str(top), "right": str(right),
            "bottom": str(bottom), "left": str(left), "isLinked": False}


def size(value, unit="px"):
    return {"unit": unit, "size": value, "sizes": []}


def container(settings=None, children=None):
    return {"id": identifier(), "elType": "container", "isInner": False,
            "settings": settings or {}, "elements": children or []}


def widget(kind, settings):
    return {"id": identifier(), "elType": "widget", "widgetType": kind,
            "isInner": False, "settings": settings, "elements": []}


def heading(title, tag="h2", color="#FFFFFF", font=24, weight="700", **extra):
    return widget("heading", {"title": title, "header_size": tag,
                              "title_color": color, "typography_typography": "custom",
                              "typography_font_family": "Inter", "typography_font_size": size(font),
                              "typography_font_weight": weight, **extra})


def text(content, color="#BDB4C9", font=18):
    return widget("text-editor", {"editor": f"<p>{content}</p>",
                                   "text_color": color, "typography_typography": "custom",
                                   "typography_font_family": "Inter",
                                   "typography_font_size": size(font)})


def button(label, url, color, outline=False):
    s = {"text": label, "link": {"url": url, "is_external": "", "nofollow": ""},
         "align": "left", "button_text_color": "#FFFFFF",
         "typography_typography": "custom", "typography_font_family": "Inter",
         "typography_font_size": size(15), "typography_font_weight": "600",
         "border_radius": box(10, 10, 10, 10), "text_padding": box(16, 28, 16, 28)}
    if outline:
        s.update({"background_color": "#FFFFFF00", "border_border": "solid",
                  "border_color": "#FFFFFF80", "border_width": box(2, 2, 2, 2)})
    else:
        s["background_color"] = color
    return widget("button", s)


def card(title, subtitle, url, image, tint, tall=False):
    # Image and text remain editable in the Elementor container/heading controls.
    return container({
        "css_classes": "dtt-hero-card",
        "min_height": size(340 if tall else 158),
        "background_background": "classic",
        "background_image": {"url": image, "id": ""},
        "background_position": "center center", "background_size": "cover",
        "background_overlay_background": "gradient",
        "background_overlay_color": tint, "background_overlay_color_b": "#00000000",
        "background_overlay_gradient_angle": size(0, "deg"),
        "background_overlay_opacity": size(0.75),
        "border_radius": box(24, 24, 24, 24),
        "overflow": "hidden", "flex_direction": "column",
        "flex_justify_content": "flex-end", "padding": box(16, 16, 16, 16),
    }, [heading(subtitle.upper(), "span", "#FFFFFFB3", 10, "700"),
        heading(title, "h3", "#FFFFFF", 16, "900", link={"url": url})])


cards = [
    ("AI Alapozás", "Tanfolyam", "/ai-alapozas", "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900", "#7C3AED", True),
    ("Google Alapok", "Tanfolyam", "/google-alapok", "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=900", "#1A73E8", False),
    ("AI Automatizáció", "Cégeknek", "/ai-automatizacio-cegeknek", "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=900", "#F97316", False),
    ("Weboldal készítés", "Szolgáltatás", "/weboldal-keszites", "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900", "#059669", False),
    ("Webshop készítés", "Szolgáltatás", "/webshop-keszites", "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900", "#DC2626", False),
]

left = container({"width": size(50, "%"), "width_tablet": size(100, "%"),
                  "flex_direction": "column", "flex_gap": {"column": "12", "row": "12", "unit": "px"}}, [
    heading("Digitális", "h1", "#FFFFFF", 76, "900",
            typography_font_size_mobile=size(48)),
    heading("tudás, ami", "div", "#FFFFFFA6", 29, "300",
            typography_font_size_mobile=size(24)),
    heading("végre érthető.", "div", "#FB923C", 76, "900",
            typography_font_size_mobile=size(48)),
    text("Weboldalt és webshopot készítünk, Google-, Canva- és AI-képzéseket tartunk - érthetően, türelmesen, kezdőknek és vállalkozóknak."),
    container({"flex_direction": "row", "flex_wrap": "wrap", "gap": "default",
               "flex_gap": {"column": "24", "row": "12", "unit": "px"}}, [
        heading(s, "span", "#F97316", 15, "700") for s in
        ("Fejlesztünk.", "Tanítunk.", "Támogatunk.")]),
    container({"flex_direction": "row", "flex_wrap": "wrap",
               "flex_gap": {"column": "12", "row": "12", "unit": "px"},
               "margin": box(12, 0, 32, 0)}, [
        button("Tanfolyamokat megnézem", "/tanfolyamok", "#F97316"),
        button("Konzultációt kérek", "/konzultacio", "#7C3AED"),
        button("AI automatizáció érdekel", "/ai-automatizacio-cegeknek", "", True)]),
    container({"flex_direction": "row", "flex_justify_content": "space-between",
               "border_border": "solid", "border_width": box(1, 0, 0, 0),
               "border_color": "#FFFFFF1F", "padding": box(32, 0, 0, 0)}, [
        container({"width": size(33, "%")}, [heading(n, "div", "#F97316", 36, "900"),
                                           text(label, "#FFFFFF73", 12)])
        for n, label in (("9+", "tanfolyam"), ("100%", "gyakorlati tudás"),
                         ("1:1", "konzultáció"))]),
])

right = container({"width": size(50, "%"), "width_tablet": size(100, "%"),
                   "hide_mobile": "hidden", "hide_tablet": "hidden",
                   "flex_direction": "row", "flex_gap": {"column": "16", "row": "16", "unit": "px"}}, [
    container({"width": size(50, "%")}, [card(*cards[0]), card(*cards[3])]),
    container({"width": size(50, "%")}, [card(*cards[1]), card(*cards[2]), card(*cards[4])]),
])

hero = container({
    "content_width": "full", "min_height": size(90, "vh"),
    "background_background": "gradient", "background_color": "#0D0517",
    "background_color_b": "#1E0D35", "background_gradient_angle": size(135, "deg"),
    "background_overlay_background": "classic",
    "background_overlay_image": {"url": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1800", "id": ""},
    "background_overlay_position": "center center", "background_overlay_size": "cover",
    "background_overlay_opacity": size(0.15),
    "flex_direction": "row", "flex_direction_tablet": "column",
    "flex_align_items": "center", "flex_justify_content": "center",
    "flex_gap": {"column": "64", "row": "40", "unit": "px"},
    "padding": box(120, 40, 120, 40), "padding_mobile": box(96, 16, 80, 16),
    "border_border": "solid", "border_width": box(4, 0, 0, 0),
    "border_color": "#F97316",
}, [left, right])

trust = container({"background_background": "classic", "background_color": "#FFFFFF",
                   "flex_direction": "row", "flex_wrap": "wrap",
                   "flex_justify_content": "space-around", "padding": box(16, 16, 16, 16)}, [
    heading("✓ " + label, "span", "#51495D", 14, "500") for label in
    ("Kezdőknek is érthető", "Gyakorlatorientált",
     "Fejlesztés + Oktatás + Támogatás", "Türelmes, emberi segítség")])

template = {"title": "DTT – Kezdőlap nyitó rész (migrációs prototípus)",
            "type": "page", "version": "0.4", "page_settings": [],
            "content": [hero, trust]}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(template, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"{OUT}: {counter} editable Elementor elements")
