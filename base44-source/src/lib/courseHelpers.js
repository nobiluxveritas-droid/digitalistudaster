/**
 * Tanfolyam segédfüggvények - szint, időtartam, formátum levezékelése
 * a központi courseCatalog adatokból.
 */

export function getCourseLevel(course) {
  if (!course) return 'kezdő';
  if (course.isProgram) return 'projektprogram';
  if (course.isService) return 'céges';
  const title = (course.title || '').toLowerCase();
  if (title.includes('pro') || title.includes('all in') || title.includes('komplett')) return 'pro';
  if (title.includes('haladó')) return 'haladó';
  if (title.includes('unas') || title.includes('shoprenter')) return 'haladó';
  if (title.includes('a munkában') || title.includes('vállalkozás')) return 'haladó';
  return 'kezdő';
}

export function getDurationCategory(course) {
  if (!course) return '4-8 óra';
  if (course.isProgram) return 'Projektprogram';
  const d = (course.duration || '').toLowerCase();
  if (d.includes('14 napos') || d.includes('többhetes')) return 'Projektprogram';
  if (d.includes('32 óra') || d.includes('36 óra')) return 'Többalkalmas';
  if (d.includes('12 óra')) return '9-12 óra';
  if (d.includes('2 alkalom') || d.includes('2 x')) return '2 alkalmas';
  if (d.includes('8 óra') || d.includes('10 óra')) return '4-8 óra';
  if (d.includes('6 óra')) return '4-8 óra';
  if (d.includes('3 óra')) return '1-3 óra';
  if (d.includes('4 óra')) return '1-3 óra';
  return '4-8 óra';
}

export function getFormatLabel(course) {
  if (!course) return '';
  if (course.isProgram) return 'Projektprogram';
  if (course.isService) return 'Egyedi';
  const f = course.format || '';
  if (f.includes('visszanézhető')) return 'Online, visszanézhető';
  if (f.toLowerCase().includes('személyes')) return 'Online vagy személyes';
  return f || 'Online';
}

export function getFormatFilterValue(course) {
  if (!course) return 'online';
  if (course.isProgram) return 'projektprogram';
  if (course.isService) return 'egyedi';
  if (course.eventType === 'webinar') return 'webinar';
  const f = (course.format || '').toLowerCase();
  if (f.includes('visszanézhető')) return 'visszanezheto';
  if (f.includes('személyes') && f.includes('online')) return 'hibrid';
  if (f.includes('személyes')) return 'szemelyes';
  return 'online';
}

export function isVisszanezheto(course) {
  if (!course) return false;
  const f = (course.format || '').toLowerCase();
  return f.includes('visszanézhető');
}

export function isSzemelyes(course) {
  if (!course) return false;
  const f = (course.format || '').toLowerCase();
  return f.includes('személyes');
}

export function getPersonalPrice(course) {
  if (!course?.pricing?.personal) return null;
  const now = new Date();
  const isIntro = now <= new Date('2026-09-30T23:59:59+02:00');
  return isIntro ? course.pricing.personal.intro : course.pricing.personal.normal;
}

export function scrollToInterestForm() {
  const el = document.getElementById('interest-form');
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}