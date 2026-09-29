/**
 * KÖZPONTI ADATFORRÁS - Digitális TudásTér 2026
 * Barrel export - minden tanfolyam, esemény és árlogika egy helyen.
 *
 * Használat:
 *   import { courses, events, getCourseBySlug, getActivePrice, formatPrice } from '@/data';
 */

export { COURSES, COURSE_CATEGORIES, getCourseBySlug, getCourseById, getCoursesByCategory, getFeaturedCourses, getPrograms, getCategoryBySlug, getCategoryByName } from './courseCatalog';
export { EVENTS_2026 } from './eventsData2026';
export { getActivePrice, getPriceDisplay, formatPrice, getTimeUntilEarlyBird, INTRO_PRICE_UNTIL, NORMAL_PRICE_FROM, EARLYBIRD_RULES } from './pricingLogic';

import { COURSES, getCourseBySlug, getCourseById } from './courseCatalog';
import { EVENTS_2026 } from './eventsData2026';
import { getActivePrice, getPriceDisplay } from './pricingLogic';

// Aliasok a könnyebb használatért
export const courses = COURSES;
export const events = EVENTS_2026;

// ─── ESEMÉNY SEGÉDFÜGGVÉNYEK ──────────────────────────────

export function getEventsByCourseSlug(slug) {
  const today = new Date().toISOString().split('T')[0];
  return EVENTS_2026
    .filter((e) => e.course_id === slug && e.date >= today && e.is_public !== false)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

export function getEventsByCourseId(courseId) {
  const today = new Date().toISOString().split('T')[0];
  return EVENTS_2026
    .filter((e) => e.course_id === courseId && e.date >= today && e.is_public !== false)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

export function getUpcomingEvents(limit = 50) {
  const today = new Date().toISOString().split('T')[0];
  return EVENTS_2026
    .filter((e) => e.date >= today && e.is_public !== false)
    .sort((a, b) => new Date(a.date + 'T' + (a.start_time || '00:00')) - new Date(b.date + 'T' + (b.start_time || '00:00')))
    .slice(0, limit);
}

export function getFeaturedUpcomingCourses(limit = 6) {
  const today = new Date().toISOString().split('T')[0];
  return EVENTS_2026
    .filter((e) =>
      e.date >= today &&
      e.is_public !== false &&
      e.is_featured === true &&
      (e.eventType === 'single_course' || e.eventType === 'project_program')
    )
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, limit);
}

export function getFeaturedPrograms() {
  return EVENTS_2026.filter((e) => e.eventType === 'project_program' && e.is_public !== false);
}

export function getCalendarEvents(month, year) {
  return EVENTS_2026.filter((e) => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() + 1 === month && d.getFullYear() === year && e.is_public !== false;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
}

export function getEventsByDate(date) {
  return EVENTS_2026.filter((e) => e.date === date && e.is_public !== false);
}

export function getEventsByCategory(category) {
  const today = new Date().toISOString().split('T')[0];
  return EVENTS_2026
    .filter((e) => e.category === category && e.date >= today && e.is_public !== false)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

// ─── ESEMÉNY SZŰRÉS ÉS RENDEZÉS ───────────────────────────

export function filterEvents(filters = {}) {
  let result = [...EVENTS_2026];

  if (filters.category && filters.category !== 'all') {
    result = result.filter((e) => e.category === filters.category);
  }
  if (filters.eventType && filters.eventType !== 'all') {
    result = result.filter((e) => e.eventType === filters.eventType);
  }
  if (filters.format && filters.format !== 'all') {
    result = result.filter((e) => e.format === filters.format);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter((e) =>
      e.title.toLowerCase().includes(q) ||
      (e.description || '').toLowerCase().includes(q) ||
      (e.category || '').toLowerCase().includes(q)
    );
  }
  if (filters.upcomingOnly) {
    const today = new Date().toISOString().split('T')[0];
    result = result.filter((e) => e.date >= today);
  }
  if (filters.dateFrom) {
    result = result.filter((e) => e.date >= filters.dateFrom);
  }
  if (filters.dateTo) {
    result = result.filter((e) => e.date <= filters.dateTo);
  }

  return result.filter((e) => e.is_public !== false);
}

export function sortEvents(events, sortMode = 'date_asc') {
  const arr = [...events];
  switch (sortMode) {
    case 'date_asc':
      return arr.sort((a, b) => new Date(a.date + 'T' + (a.start_time || '00:00')) - new Date(b.date + 'T' + (b.start_time || '00:00')));
    case 'date_desc':
      return arr.sort((a, b) => new Date(b.date + 'T' + (b.start_time || '00:00')) - new Date(a.date + 'T' + (a.start_time || '00:00')));
    case 'title_asc':
      return arr.sort((a, b) => a.title.localeCompare(b.title, 'hu'));
    case 'title_desc':
      return arr.sort((a, b) => b.title.localeCompare(a.title, 'hu'));
    case 'category':
      return arr.sort((a, b) => (a.category || '').localeCompare(b.category || '', 'hu'));
    default:
      return arr;
  }
}

// ─── ESEMÉNY DÁTUMFORMÁZÁS ────────────────────────────────

export function formatEventDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' });
}

export function formatEventTime(timeStr) {
  if (!timeStr) return '';
  return timeStr.slice(0, 5);
}

export function formatEventDateTime(event) {
  if (!event) return '';
  return `${formatEventDate(event.date)} ${formatEventTime(event.start_time)}`;
}

// ─── ESEMÉNY BOOSTELÉS (course adatok hozzáadása) ──────────

const COURSE_DETAIL_PATHS = {
  'google-chrome': '/tanfolyamok/google-chrome',
  'google-gmail': '/tanfolyamok/google-gmail',
  'google-drive': '/tanfolyamok/google-drive',
  'google-meet-naptar-fordito': '/tanfolyamok/google-meet-naptar-fordito',
  'youtube-fotok-wallet': '/tanfolyamok/youtube-fotok-wallet',
  'google-all-in': '/tanfolyamok/google-all-in',
  'canva-alapok': '/tanfolyamok/canva-alapok',
  'canva-halado': '/tanfolyamok/canva-halado',
  'canva-pro': '/tanfolyamok/canva-pro',
  'canva-komplett': '/tanfolyamok/canva-pro',
  'ai-otthon': '/tanfolyamok/ai-otthon',
  'ai-alapozo': '/tanfolyamok/ai-alapozo',
  'ai-a-munkaban': '/tanfolyamok/ai-a-munkaban',
  'ai-a-vallalkozasban': '/tanfolyamok/ai-a-munkaban',
  'android-iphone-tippek': '/tanfolyamok/android-iphone-tippek',
  'android-iphone-alapismeretek': '/tanfolyamok/android-iphone-alapismeretek',
  'windows-mac-alapismeretek': '/tanfolyamok/windows-mac-alapismeretek',
  'okostelefon-kezeles-idosebbeknek': '/tanfolyamok/okostelefon-kezeles-idosebbeknek',
  'weboldal-kihivas': '/tanfolyamok/weboldal-kihivas',
  'webshop-kihivas': '/webshop-kihivas',
  'vallalkozoi-digitalis-alapok': '/tanfolyamok/vallalkozoi-digitalis-alapok',
  'unas-admin-alap': '/tanfolyamok/unas-admin-alap',
  'unas-admin-halado': '/tanfolyamok/unas-admin-halado',
  'unas-admin-teljes': '/tanfolyamok/unas-admin-teljes',
  'shoprenter-admin-alap': '/tanfolyamok/shoprenter-admin-alap',
  'shoprenter-admin-halado': '/tanfolyamok/shoprenter-admin-halado',
  'shoprenter-admin-teljes': '/tanfolyamok/shoprenter-admin-teljes',
};

const CATEGORY_STYLES = {
  'Google tanfolyamok': { color: '#4285F4', bg: '#F0F7FF', icon: '🔍' },
  'Canva képzések': { color: '#18BFD6', bg: '#F0FFFE', icon: '🎨' },
  'AI képzések': { color: '#7C3AED', bg: '#F5F3FF', icon: '🤖' },
  'Weboldal kihívás': { color: '#FF7A1A', bg: '#FFF5F0', icon: '🌐' },
  'Weboldal Kihívás': { color: '#FF7A1A', bg: '#FFF5F0', icon: '🌐' },
  'Webshop kihívás': { color: '#26313D', bg: '#F5F5F5', icon: '🛒' },
  'Webshop Kihívás': { color: '#26313D', bg: '#F5F5F5', icon: '🛒' },
  'Okostelefon & számítógép': { color: '#10B981', bg: '#F0FDF4', icon: '📱' },
  'Okostelefon és számítógép': { color: '#10B981', bg: '#F0FDF4', icon: '📱' },
  'Vállalkozói digitális alapok': { color: '#D7B66A', bg: '#FFFBEB', icon: '💼' },
  'Vállalkozói Digitális Alapok': { color: '#D7B66A', bg: '#FFFBEB', icon: '💼' },
  'Céges képzések': { color: '#6B35D8', bg: '#F5F3FF', icon: '🏢' },
  'Webináriumok': { color: '#10B981', bg: '#F0FDF4', icon: '📢' },
};

export { COURSE_DETAIL_PATHS, CATEGORY_STYLES };

// Szint meghatározása tanfolyam kategória és cím alapján
function deriveLevel(courseInfo, event) {
  if (event?.eventType === 'project_program' || event?.event_type === 'project_program') return 'projektprogram';
  if (event?.eventType === 'webinar' || event?.event_type === 'webinar') return 'kezdő';
  if (courseInfo?.badge === 'Üzleti szolgáltatás') return 'céges';
  const title = (courseInfo?.title || event?.title || '').toLowerCase();
  const category = (courseInfo?.category || event?.category || '').toLowerCase();
  if (title.includes('pro') || title.includes('haladó') || title.includes('komplett') || title.includes('all in')) return 'pro';
  if (title.includes('alap') || title.includes('alapozó') || title.includes('otthon') || title.includes('tippek') || title.includes('mini')) return 'kezdő';
  if (category.includes('ai') || category.includes('canva') || category.includes('google')) return 'haladó';
  return 'kezdő';
}

function deriveDurationCategory(courseInfo, event) {
  const dur = courseInfo?.duration || '';
  const durLower = dur.toLowerCase();
  if (durLower.includes('14 nap') || durLower.includes('többhetes') || durLower.includes('projektprogram')) return 'kihívás / projektprogram';
  if (durLower.includes('32') || durLower.includes('36') || durLower.includes('több')) return 'többnapos';
  if (durLower.includes('2 x') || durLower.includes('2 alkalom')) return '2 alkalmas';
  if (durLower.includes('12 óra')) return '1 nap';
  if (durLower.includes('8 óra')) return '1 nap';
  if (durLower.includes('6 óra')) return 'fél nap';
  if (durLower.includes('3 óra')) return '3 óra';
  const start = event?.start_time;
  const end = event?.end_time;
  if (start && end && start !== end) {
    try {
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      const hours = (eh + em / 60) - (sh + sm / 60);
      if (hours <= 2) return '1-2 óra';
      if (hours <= 3) return '3 óra';
      if (hours <= 5) return 'fél nap';
      return '1 nap';
    } catch { /* ignore */ }
  }
  return '1 nap';
}

export function enrichEvent(event) {
  if (!event) return null;

  const courseInfo = event.course_id ? getCourseById(event.course_id) : null;
  const categoryStyle = CATEGORY_STYLES[event.category] || { color: '#6B35D8', bg: '#F5F3FF', icon: '📚' };
  const detailsUrl = event.course_id ? (COURSE_DETAIL_PATHS[event.course_id] || '#') : '#';
  const priceInfo = courseInfo ? getActivePrice(courseInfo, event) : null;
  const level = deriveLevel(courseInfo, event);
  const duration = courseInfo?.duration || '';
  const durationCategory = deriveDurationCategory(courseInfo, event);
  const businessRecommended = courseInfo?.recommendedForBusiness || false;

  return {
    ...event,
    courseInfo,
    categoryStyle,
    detailsUrl,
    priceInfo,
    priceLabel: getEventPriceLabel(event, priceInfo),
    formattedDate: formatEventDate(event.date),
    formattedTime: formatEventTime(event.start_time),
    level,
    duration,
    durationCategory,
    businessRecommended,
  };
}

export function getEventPriceLabel(event, priceInfo) {
  if (!event) return '';
  if (event.eventType === 'webinar' || event.event_type === 'webinar') return 'Díjmentes webinár';
  if (event.eventType === 'project_session' || event.event_type === 'project_session') return 'A program része';
  if (!priceInfo) return 'Ár hamarosan';
  if (priceInfo.isFree) return 'Díjmentes webinár';
  if (priceInfo.isCustom) return 'Egyedi ajánlat';
  if (priceInfo.isPartOfProgram) return 'A program része';
  if (!priceInfo.current) return 'Ár hamarosan';
  return priceInfo.current.toLocaleString('hu-HU') + ' Ft';
}

// ─── LEGACY COMPATIBILITY: enrichEventData alias ─────────
export const enrichEventData = enrichEvent;

// ─── LEGACY COMPATIBILITY: COURSES_PRICING ───────────────
// A courseDataUpdated.js importjait támogatja
export const COURSES_PRICING = COURSES.reduce((acc, c) => {
  acc[c.id] = {
    title: c.title,
    duration: c.duration,
    category: c.category,
    categorySlug: c.categorySlug,
    eventType: c.eventType,
    pricing: c.pricing || {},
    featured: c.featured,
  };
  return acc;
}, {});

export function getCoursePrice(courseId, eventDate, format = 'online') {
  const course = getCourseById(courseId);
  if (!course) return null;

  const fakeEvent = { date: eventDate, format, eventType: course.eventType };
  const price = getActivePrice(course, fakeEvent);
  if (!price) return null;

  const pricing = course.pricing?.[format] || course.pricing?.online || course.pricing?.standard;
  if (!pricing) return null;

  return {
    current: price.current,
    intro: pricing.intro,
    normal: pricing.normal,
    hasIntro: price.isIntroPrice,
    hasEarlyBird: price.hasEarlyBird,
    earlyBirdDiscount: price.earlyBirdDiscount,
    formatted: price.current ? price.current.toLocaleString('hu-HU') + ' Ft' : 'Egyedi ajánlat',
  };
}

export function getCourseInfo(courseId) {
  return COURSES_PRICING[courseId] || null;
}

export function getAllCoursesForCategory(slug) {
  return COURSES.filter((c) => c.categorySlug === slug);
}