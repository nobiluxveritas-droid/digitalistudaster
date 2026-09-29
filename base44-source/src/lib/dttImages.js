/**
 * DTT központi képtérkép (image mapping).
 * Minden AI-generált és marketing kép Base44 URL-je, cikk slug alapján szervezve.
 * Az articles.js ezt használja az Unsplash URL-ek felülírására.
 */

const B = 'https://base44.app/api/apps/69fafd4eb57d3861ab537352/files/mp/public/69fafd4eb57d3861ab537352';

export const DTT_IMAGES = {
  // ─── AI érthetően ──────────────────────────────────────────
  'mi-az-a-chatgpt-es-hogyan-segithet-vallalkozasodban': {
    hero: `${B}/d0765d8c3_21-chatgpt-vallalkozoknak-attekinto-grafika-fekvo.png`,
    sections: {
      0: `${B}/0fb8dbdb0_26-chatgpt-tartalomkeszites-vallalkozoknak-fekvo.png`,
      1: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/d8ebaf2b0_generated_image.png',
    },
    infographic: `${B}/5715abf61_mi-az-a-chatgpt-es-hogyan-segithet-vallalkozasodban-04-infografika-chatgpt-hasznalati-teruletek-kisvallalko.jpg`,
  },
  '5-modja-ahogy-az-ai-megkonnyi-a-mindennapjaidat': {
    hero: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/dcbe17e59_generated_image.png',
    sections: {
      0: `${B}/b574b1624_25-ai-napi-feladatok-otletek-grafika-fekvo.png`,
      2: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/106eb4549_generated_image.png',
    },
    infographic: `${B}/4b66ef636_5-modja-ahogy-az-ai-megkonnyi-a-mindennapjaidat-04-infografika-5-terulet-ahol-az-ai-segit-szovegiras-ug.jpg`,
  },
  'ai-vs-emberek-mitol-felsz-es-miert-nem-kell': {
    hero: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/31cf03588_generated_image.png',
    sections: {
      0: `${B}/2e0aab41a_29-ai-es-ember-egyuttmukodes-grafika-fekvo.png`,
      1: `${B}/c4603c221_28-ai-feladat-asszisztens-munkafolyamat-fekvo.png`,
    },
    infographic: `${B}/5ddcff44c_ai-vs-emberek-mitol-felsz-es-miert-nem-kell-04-infografika-3-dolog-amiben-az-ai-segit-3-dolog-amibe.jpg`,
  },
  'hogyan-automatizald-az-ugyfelkezelesed-ai-val': {
    hero: `${B}/ee97f08f9_17-ai-crm-ugyfelkezeles-iranyitopult-fekvo.png`,
    sections: {
      0: `${B}/c1d32de1c_hogyan-automatizald-az-ugyfelkezelesed-ai-val-02-automatizalasi-folyamatok-feliratkozas-visszaigazola.jpg`,
      2: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/14c046711_generated_image.png',
    },
    infographic: `${B}/f7552fea7_hogyan-automatizald-az-ugyfelkezelesed-ai-val-04-infografika-ugyfelkezeles-automatizalasi-lepesek-fog.jpg`,
  },
  'email-marketing-kezdoknek-hogyan-kommunikalj-hatekonyan-ugyfelekkel': {
    hero: `${B}/8d5a390a5_19-ai-email-marketing-tartalomkeszites-fekvo.png`,
    sections: {
      0: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/5ac040aa8_generated_image.png',
      2: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/b077b0aec_generated_image.png',
    },
    infographic: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/ee012a1af_generated_image.png',
  },

  // ─── Google tippek ──────────────────────────────────────────
  'google-workspace-kezedoknek-minden-amit-tudnoun-kell': {
    hero: `${B}/70ae83df9_google-workspace-kezedoknek-minden-amit-tudnoun-kell-01-borito.png`,
    sections: {
      0: `${B}/1e3e3eeeb_google-workspace-kezedoknek-minden-amit-tudnoun-kell-04-google-workspace-kezdo-terkep-mit-mire-hasznalj.jpg`,
      2: `${B}/c5b65d5e6_google-workspace-kezedoknek-minden-amit-tudnoun-kell-03-kaoszbol-rendszer-elotte-utana-vizual-bal-oldalon-ka.jpg`,
    },
  },
  'hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok': {
    hero: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/e948d4eea_generated_image.png',
    sections: {
      0: `${B}/f4b2457f9_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-02-helyi-seo-fogalma-terkep-es-tu-weboldal-es-google-ta.jpg`,
      1: `${B}/46c46f055_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-03-google-business-profil-kartya-a-keresesi-eredmenyek-.jpg`,
    },
    infographic: `${B}/061691dd9_hogyan-talaljanak-rad-a-google-ban-helyi-seo-alapok-04-infografika-helyi-seo-lepesei-google-profil-velemeny.jpg`,
  },
  'google-drive-docs-sheets-digitalis-iroda-a-zsebedben': {
    hero: `${B}/5ab88f055_30-google-eszkozok-vallalkozoknak-fekvo.png`,
    sections: {
      0: `${B}/71f9f9bd0_31-digitalis-iroda-csapateszkozok-fekvo.png`,
      1: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/26998f87e_generated_image.png',
    },
  },

  // ─── Canva tippek ───────────────────────────────────────────
  'canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt': {
    hero: `${B}/39b83b3e1_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-01-borito.png`,
    sections: {
      1: `${B}/3fb6ef25f_canva-kezedoknek-hogyan-keszits-profi-grafikat-30-perc-alatt-02-rossz-poszt-vs-jo-poszt-elotte-utana-olvashatosagi-p.jpg`,
      2: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/112da4cc2_generated_image.png',
    },
  },
  'canva-pro-vs-free-megeri-a-valtas': {
    hero: `${B}/2a6cdeb96_canva-pro-vs-free-megeri-a-valtas-01-borito.png`,
    sections: {
      0: `${B}/06fc082a2_canva-pro-vs-free-megeri-a-valtas-02-canva-ingyenes-sablonok-gyujtemenye-kulonbozo-katego.jpg`,
      1: `${B}/00cc37449_canva-pro-vs-free-megeri-a-valtas-03-canva-pro-funkciok-hatter-eltavolitas-brand-kit-magi.jpg`,
    },
  },
  '7-canva-tipp-amitol-azonnal-profizabb-lesz-a-kommunikaciod': {
    hero: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/df3658652_generated_image.png',
    sections: {
      0: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/52c6d902f_generated_image.png',
      2: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/64b4a6184_generated_image.png',
    },
  },

  // ─── Weboldal és webshop ────────────────────────────────────
  'weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded': {
    hero: `${B}/45eb510ee_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-01-borito.png`,
    sections: {
      0: `${B}/f8ed4248f_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-02-weboldal-vs-webshop-osszehasonlitas-bemutatkozo-olda.jpg`,
      1: `${B}/5c114d8f3_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-03-dontesi-fa-weboldal-vagy-webshop-uzleti-modell-alapj.jpg`,
    },
    infographic: `${B}/1535e0229_weboldal-vagy-webshop-melyiket-valaszd-ha-most-kezded-04-infografika-weboldal-vs-webshop-dontesi-fa-uzleti-mo.jpg`,
  },
  'miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga': {
    hero: `${B}/ec583a50d_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-01-borito.png`,
    sections: {
      0: `${B}/11cacd43b_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-02-berelt-figyelem-vs-sajat-digitalis-otthon-metaforiku.png`,
      1: `${B}/7170c19e7_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-03-5-ok-amiert-kell-sajat-weboldal-ikonok.jpg`,
    },
    infographic: `${B}/4137fb685_miert-nem-eleg-a-facebook-oldal-a-sajat-weboldal-fontossaga-04-5-ok-amiert-kell-sajat-weboldal.jpg`,
  },
  'webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen': {
    hero: `${B}/66d6be1db_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-01-borito.png`,
    sections: {
      0: `${B}/99329b3a5_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-02-vevoi-ut-terkep-erkezes-bizalom-termek-kosar-fizetes.jpg`,
      1: `${B}/7296574de_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-03-kezdo-webshopos-hibak-ikonokkal-tul-sok-valasztas-ke.jpg`,
    },
    infographic: `${B}/936b81fd9_webshop-inditas-lepesrol-lepesre-mire-figyelj-az-elejen-04-webshop-inditas-7-alaplepesben.jpg`,
  },
  'weboldal-lavanyzterv-arajanlat-vallalkozoknak': {
    hero: `${B}/e9f33d14e_weboldal-lavanyzterv-arajanlat-vallalkozoknak-01-borito.png`,
    sections: {
      0: `${B}/bb110d510_weboldal-lavanyzterv-arajanlat-vallalkozoknak-02-weboldal-projekt-kezdete-kerdoiv-latvanyterv-arajanl.jpg`,
      1: `${B}/0d86babde_weboldal-lavanyzterv-arajanlat-vallalkozoknak-03-latvanyterv-es-arajanlat-vizualis-irany-oldalstruktu.jpg`,
    },
    infographic: `${B}/b61ea0db9_weboldal-lavanyzterv-arajanlat-vallalkozoknak-04-infografika-latvanyterves-arajanlat-folyamata-kerdoi.jpg`,
  },
  'webshop-indito-kerdoiv-es-latvanytervs-arajanlat': {
    hero: `${B}/a4ab1dce6_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-01-borito.png`,
    sections: {
      0: `${B}/9e3f09d96_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-02-webshop-tervezes-platform-termekek-fizetes-dizajn-do.jpg`,
      1: `${B}/91db0916f_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-03-webshop-kerdoiv-es-latvanyterv-strukturalt-folyamat-.jpg`,
    },
    infographic: `${B}/2e377af38_webshop-indito-kerdoiv-es-latvanytervs-arajanlat-04-infografika-webshop-inditas-folyamata-kerdoiv-inspir.jpg`,
  },

  // ─── Digitális alapok ──────────────────────────────────────
  'digitalis-alapok-vallalkozoknak-hol-kezd-el-ha-mindentol-felsz': {
    hero: `${B}/e9fdee09c_digitalis-alapok-vallalkozoknak-hol-kezd-el-ha-mindentol-felsz-01-borito.png`,
    sections: {
      0: `${B}/bfe860552_20-vallalkozoi-feladattervezes-digitalis-eszkozok-fekvo.png`,
      2: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/bbed7a71e_generated_image.png',
      5: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/a52338d30_generated_image.png',
    },
  },
  'jelszovezetes-biztonsag-adatmentes-amit-minden-v\u00e1llalkozonak-tudnia-kell': {
    hero: `${B}/e3be903c2_jelszovezetes-biztonsag-adatmentes-amit-minden-vallalkozonak-tudnia-kell-01-borito.jpg`,
    sections: {
      0: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/c42799fc4_generated_image.png',
      4: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/380baa3dd_generated_image.png',
    },
  },
  'okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar': {
    hero: `${B}/b2a56c1e1_okostelefon-mint-uzleti-eszkoz-mit-intezhetel-el-ma-mar-01-borito.png`,
    sections: {
      0: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/27d9a3d92_generated_image.png',
      1: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/edd30c0f4_generated_image.png',
    },
  },

  // ─── Vállalkozói eszközök ───────────────────────────────────
  'a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak': {
    hero: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/73ebd2aac_generated_image.png',
    sections: {
      0: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/6c948dba1_generated_image.png',
      3: `${B}/1cc49457c_a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak-02-kezdo-csomag-vizual-gmail-drive-canva-naptar-sheets-.jpg`,
    },
    infographic: `${B}/0d81e32c9_a-10-legjobb-ingyenes-digitalis-eszkoz-kisvallalkozoknak-03-milyen-eszkozt-valassz-ha-ez-a-problemad-dontesi-fa.jpg`,
  },
};

/**
 * Apply DTT images to an article object.
 * Replaces heroImage.url, section images, and infographic.url with Base44 URLs where available.
 */
export function applyDTTImages(article) {
  const mapping = DTT_IMAGES[article.slug];
  if (!mapping) return article;

  const updated = { ...article };

  // Hero image
  if (mapping.hero && updated.heroImage) {
    updated.heroImage = { ...updated.heroImage, url: mapping.hero };
  }
  if (mapping.hero && !updated.heroImage) {
    updated.heroImage = { url: mapping.hero, alt: updated.title, aspectRatio: '16:9' };
  }
  // Also update the main `image` field
  if (mapping.hero) {
    updated.image = mapping.hero;
  }

  // Section images
  if (mapping.sections && updated.sections) {
    updated.sections = updated.sections.map((section, i) => {
      const imgUrl = mapping.sections[i];
      if (imgUrl) {
        return {
          ...section,
          image: section.image
            ? { ...section.image, url: imgUrl }
            : { url: imgUrl, alt: section.heading, revealDirection: i % 2 === 0 ? 'right' : 'left', overlayColor: 'gradient', aspectRatio: '4:3' },
        };
      }
      return section;
    });
  }

  // Infographic
  if (mapping.infographic) {
    updated.infographic = updated.infographic
      ? { ...updated.infographic, url: mapping.infographic }
      : { url: mapping.infographic, alt: updated.title, aspectRatio: '1:1' };
  }

  return updated;
}