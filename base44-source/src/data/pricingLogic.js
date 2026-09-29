/**
 * Központi árlogika - Digitális TudásTér 2026
 *
 * SZABÁLYOK:
 *
 * 1. Bevezető ár: 2026-09-30 23:59-ig (Europe/Budapest)
 *    2026-10-01 00:00-tól a normálár jelenik meg.
 *
 * 2. Induló nyári EarlyBird akció:
 *    2026-07-15 23:59-ig minden fizetős tanfolyamra és projektprogramra
 *    jár 15% EarlyBird kedvezmény a bevezető árból.
 *    Webináriumokra nem vonatkozik. Project_session-re nem vonatkozik.
 *
 * 3. Gördülő EarlyBird szabály (2026-07-16-tól):
 *    Minden olyan fizetős tanfolyamra / projektprogramra jár 15% EarlyBird
 *    kedvezmény, amelynek kezdési dátuma még legalább 21 napra van.
 *    earlyBirdDeadline = eventStartDate - 21 nap, 23:59
 *    Ha now <= earlyBirdDeadline, akkor aktív a 15%.
 *
 * 4. EarlyBird csak a bevezető árból számolódik.
 *    Ha nincs aktív EarlyBird, de még 2026-09-30 előtt vagyunk,
 *    akkor a bevezető ár jelenik meg.
 *
 * 5. Webinárumoknál soha nem jelenik meg ár, EarlyBird, bevezető ár.
 *    Csak a "Díjmentes webinár" felirat.
 */

import { EVENTS_2026 } from './eventsData2026';

// Időzóna: Europe/Budapest (UTC+2 nyáron, UTC+1 télen)
export const INTRO_PRICE_UNTIL = new Date('2026-09-30T23:59:59+02:00');
export const NORMAL_PRICE_FROM = new Date('2026-10-01T00:00:00+02:00');
export const PRICE_CUTOFF_DATE = INTRO_PRICE_UNTIL;

// Nyári induló EarlyBird akció határidő
export const SUMMER_EARLYBIRD_DEADLINE = new Date('2026-07-15T23:59:59+02:00');

// EarlyBird kedvezmény mértéke
export const EARLYBIRD_DISCOUNT = 15;

// Gördülő EarlyBird: ennyi nappal indulás előtt jár még
export const ROLLING_EARLYBIRD_DAYS = 21;

export const EARLYBIRD_RULES = {
  summer: {
    cutoff: SUMMER_EARLYBIRD_DEADLINE,
    discount: EARLYBIRD_DISCOUNT,
    label: 'EarlyBird -15%',
  },
  rolling: {
    days: ROLLING_EARLYBIRD_DAYS,
    discount: EARLYBIRD_DISCOUNT,
    label: 'EarlyBird -15%',
  },
};

/**
 * Formázott ár megjelenítés (magyar Ft formátum)
 * Soha nem ad vissza 0 Ft, NaN, undefined értéket fizetős termékeknél
 */
export function formatPrice(price) {
  if (typeof price !== 'number' || isNaN(price) || price === 0) return 'Egyedi ajánlat';
  return price.toLocaleString('hu-HU') + ' Ft';
}

/**
 * Esemény kezdési dátumának meghatározása (project_program esetén a program dátuma).
 * Ha az esemény egy project_session, a szülő program dátumát keressük.
 */
function getEventStartDate(event) {
  if (!event) return null;

  // Ha project_session, keressük a szülő project_program-ot
  if (event.eventType === 'project_session' || event.event_type === 'project_session') {
    const parentId = event.parent_program_id;
    if (parentId) {
      const parent = EVENTS_2026.find((e) => e.slug === parentId);
      if (parent) return parent.date;
    }
    return event.date; // fallback
  }

  return event.date;
}

/**
 * EarlyBird határidő kiszámítása egy eseményhez.
 * Visszaadja a dátumot, ameddig aktív az EarlyBird, vagy null-t, ha nem jár.
 */
export function getEarlyBirdDeadline(event, currentDate = new Date()) {
  if (!event) return null;

  const eventType = event.eventType || event.event_type;

  // Webináriumra nem jár
  if (eventType === 'webinar') return null;
  // Project_session-re nem jár
  if (eventType === 'project_session') return null;

  const eventDate = getEventStartDate(event);
  if (!eventDate) return null;

  // Ha az esemény már elmúlt, nincs EarlyBird
  const eventD = new Date(eventDate + 'T00:00:00');
  if (eventD < currentDate) return null;

  const now = currentDate;

  // 1. Nyári induló EarlyBird: 2026-07-15 23:59-ig minden fizetős eseményre
  if (now <= SUMMER_EARLYBIRD_DEADLINE) {
    return SUMMER_EARLYBIRD_DEADLINE;
  }

  // 2. Gördülő EarlyBird: eventStartDate - 21 nap, 23:59
  // Europe/Budapest = UTC+2 nyáron
  const deadline = new Date(eventDate + 'T23:59:59+02:00');
  deadline.setUTCDate(deadline.getUTCDate() - ROLLING_EARLYBIRD_DAYS);

  // Ha now <= deadline, akkor aktív
  if (now <= deadline) {
    return deadline;
  }

  return null;
}

/**
 * Aktuális ár meghatározása dátum alapján
 * @param {object} course - tanfolyam a courseCatalog-ból
 * @param {object} event - esemény (opcionális)
 * @param {Date} currentDate - aktuális dátum (opcionális, default now)
 * @returns {object} { current, original, intro, normal, hasDiscount, hasEarlyBird, earlyBirdDiscount, label, isIntroPrice, earlyBirdDeadline }
 */
export function getActivePrice(course, event, currentDate = new Date()) {
  if (!course) return null;

  const now = currentDate;
  const eventType = event?.eventType || event?.event_type || course.eventType;

  // Webinárum - díjmentes
  if (eventType === 'webinar') {
    return {
      current: 0,
      original: 0,
      intro: 0,
      normal: 0,
      hasDiscount: false,
      hasEarlyBird: false,
      earlyBirdDiscount: 0,
      label: 'Díjmentes webinár',
      isIntroPrice: false,
      isFree: true,
      earlyBirdDeadline: null,
    };
  }

  // Céges szolgáltatás - egyedi ajánlat
  if (course.isService || course.ctaType === 'questionnaire') {
    return {
      current: null,
      original: null,
      intro: null,
      normal: null,
      hasDiscount: false,
      hasEarlyBird: false,
      earlyBirdDiscount: 0,
      label: 'Egyedi ajánlat',
      isIntroPrice: false,
      isCustom: true,
      earlyBirdDeadline: null,
    };
  }

  // Project session - nincs külön ár
  if (eventType === 'project_session') {
    return {
      current: null,
      original: null,
      intro: null,
      normal: null,
      hasDiscount: false,
      hasEarlyBird: false,
      earlyBirdDiscount: 0,
      label: 'A program része',
      isIntroPrice: false,
      isPartOfProgram: true,
      earlyBirdDeadline: null,
    };
  }

  // Online vagy személyes ár
  const format = event?.format || 'online';
  const pricing = course.pricing?.[format] || course.pricing?.online || course.pricing?.standard;
  if (!pricing) return null;

  // Ha az eseménynek saját árai vannak (project_program), használjuk azokat
  const introPrice = event?.intro_price != null ? event.intro_price : pricing.intro;
  const normalPrice = event?.normal_price != null ? event.normal_price : pricing.normal;

  // Bevezető vagy normál fázis
  const isIntroPhase = now <= INTRO_PRICE_UNTIL;
  const basePrice = isIntroPhase ? introPrice : normalPrice;

  // EarlyBird logika
  const earlyBirdDeadline = getEarlyBirdDeadline(event, now);
  const hasEarlyBird = earlyBirdDeadline !== null;

  let currentPrice = basePrice;
  let earlyBirdDiscount = 0;
  let label = '';

  if (hasEarlyBird) {
    earlyBirdDiscount = EARLYBIRD_DISCOUNT;
    currentPrice = Math.round(introPrice * (1 - earlyBirdDiscount / 100));
    label = 'EarlyBird -15%';
  } else if (isIntroPhase && introPrice && normalPrice && introPrice < normalPrice) {
    label = 'Bevezető ár 2026.09.30-ig';
  }

  return {
    current: currentPrice,
    original: isIntroPhase ? normalPrice : null,
    intro: introPrice,
    normal: normalPrice,
    hasDiscount: hasEarlyBird || (isIntroPhase && introPrice < normalPrice),
    hasEarlyBird,
    earlyBirdDiscount,
    label,
    isIntroPrice: isIntroPhase && !hasEarlyBird,
    earlyBirdDeadline,
    formatted: formatPrice(currentPrice),
  };
}

/**
 * Egységes ármegjelenítés UI komponensekhez
 * @returns {object} { displayText, subText, showStrikethrough, strikethroughText, badge, badgeColor, earlyBirdPrice, introPrice, normalPrice, earlyBirdDeadline }
 */
export function getPriceDisplay(course, event, currentDate = new Date()) {
  const price = getActivePrice(course, event, currentDate);
  if (!price) {
    return {
      displayText: 'Ár hamarosan',
      subText: '',
      showStrikethrough: false,
      strikethroughText: '',
      badge: '',
      badgeColor: null,
    };
  }

  // Webinárum
  if (price.isFree) {
    return {
      displayText: 'Díjmentes webinár',
      subText: '',
      showStrikethrough: false,
      strikethroughText: '',
      badge: '',
      badgeColor: null,
    };
  }

  // Egyedi ajánlat
  if (price.isCustom) {
    return {
      displayText: 'Egyedi ajánlat',
      subText: '',
      showStrikethrough: false,
      strikethroughText: '',
      badge: '',
      badgeColor: null,
    };
  }

  // Projekt session
  if (price.isPartOfProgram) {
    return {
      displayText: 'A program része',
      subText: '',
      showStrikethrough: false,
      strikethroughText: '',
      badge: '',
      badgeColor: null,
    };
  }

  // Normál fázis (2026.10.01 után)
  if (!price.isIntroPrice && !price.hasEarlyBird) {
    return {
      displayText: formatPrice(price.normal),
      subText: '',
      showStrikethrough: false,
      strikethroughText: '',
      badge: '',
      badgeColor: null,
    };
  }

  // EarlyBird aktív
  if (price.hasEarlyBird) {
    return {
      displayText: formatPrice(price.current),
      subText: '',
      showStrikethrough: true,
      strikethroughText: formatPrice(price.intro),
      badge: 'EarlyBird -15%',
      badgeColor: '#10B981',
      earlyBirdPrice: price.current,
      introPrice: price.intro,
      normalPrice: price.normal,
      earlyBirdDeadline: price.earlyBirdDeadline,
    };
  }

  // Bevezető ár (EarlyBird nélkül)
  const showStrikethrough = price.normal && price.normal > price.current;
  return {
    displayText: formatPrice(price.current),
    subText: '',
    showStrikethrough,
    strikethroughText: showStrikethrough ? formatPrice(price.normal) : '',
    badge: 'Bevezető ár 2026.09.30-ig',
    badgeColor: '#FF7A1A',
    introPrice: price.intro,
    normalPrice: price.normal,
  };
}

/**
 * EarlyBird visszaszámlálás
 */
export function getTimeUntilEarlyBird(course, event, currentDate = new Date()) {
  if (!course || course.eventType === 'webinar' || course.isService) return null;

  const price = getActivePrice(course, event, currentDate);
  if (!price?.hasEarlyBird || !price.earlyBirdDeadline) return null;

  const now = currentDate;
  const diff = price.earlyBirdDeadline - now;

  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return `${days} nap ${hours} óra`;
  if (hours > 0) return `${hours} óra ${minutes} perc`;
  return `${minutes} perc`;
}