/**
 * Kategória színlogika - naptár, kártyák, badge-ek számára.
 * A felhasználó által megadott színrendszer:
 * - AI: lila/ibolya
 * - Canva: türkiz
 * - Weboldal/webshop: narancs/arany
 * - Google/digitális alapok: zöld
 * - Webináriumok: világoskék/cyan
 * - Kihívások (projektprogramok): rózsaszín/magenta
 * - Konzultáció/audit: prémium arany
 */

export const CATEGORY_COLORS = {
  'AI képzések': { primary: '#7C3AED', light: '#A78BFA', bg: 'rgba(124, 58, 237, 0.18)' },
  'Canva képzések': { primary: '#18BFD6', light: '#67E8F9', bg: 'rgba(24, 191, 214, 0.18)' },
  'Weboldal kihívás': { primary: '#FF7A1A', light: '#FB923C', bg: 'rgba(255, 122, 26, 0.18)' },
  'Weboldal Kihívás': { primary: '#FF7A1A', light: '#FB923C', bg: 'rgba(255, 122, 26, 0.18)' },
  'Webshop kihívás': { primary: '#F59E0B', light: '#FBBF24', bg: 'rgba(245, 158, 11, 0.18)' },
  'Webshop Kihívás': { primary: '#F59E0B', light: '#FBBF24', bg: 'rgba(245, 158, 11, 0.18)' },
  'Google tanfolyamok': { primary: '#10B981', light: '#34D399', bg: 'rgba(16, 185, 129, 0.18)' },
  'Okostelefon & számítógép': { primary: '#10B981', light: '#34D399', bg: 'rgba(16, 185, 129, 0.18)' },
  'Okostelefon és számítógép': { primary: '#10B981', light: '#34D399', bg: 'rgba(16, 185, 129, 0.18)' },
  'Vállalkozói digitális alapok': { primary: '#D7B66A', light: '#E5C77B', bg: 'rgba(215, 182, 106, 0.18)' },
  'Vállalkozói Digitális Alapok': { primary: '#D7B66A', light: '#E5C77B', bg: 'rgba(215, 182, 106, 0.18)' },
  'Webináriumok': { primary: '#06B6D4', light: '#22D3EE', bg: 'rgba(6, 182, 212, 0.18)' },
  'Céges képzések': { primary: '#D7B66A', light: '#E5C77B', bg: 'rgba(215, 182, 106, 0.18)' },
};

/**
 * Esemény kategória színének lekérdezése.
 * Kezeli az esemény típusát (webinar, project_program, stb.) és a kategóriát.
 */
export function getEventCategoryColor(event) {
  if (!event) return { primary: '#7C3AED', light: '#A78BFA', bg: 'rgba(124, 58, 237, 0.18)' };
  const type = event.eventType || event.event_type;
  if (type === 'webinar') return { primary: '#06B6D4', light: '#22D3EE', bg: 'rgba(6, 182, 212, 0.18)' };
  if (type === 'project_program') return { primary: '#EC4899', light: '#F472B6', bg: 'rgba(236, 72, 153, 0.18)' };
  if (type === 'project_session') return { primary: '#F472B6', light: '#F9A8D4', bg: 'rgba(244, 114, 182, 0.14)' };
  return CATEGORY_COLORS[event.category] || { primary: '#7C3AED', light: '#A78BFA', bg: 'rgba(124, 58, 237, 0.18)' };
}

/**
 * Tanfolyam kategória színének lekérdezése course objektum alapján.
 */
export function getCourseCategoryColor(course) {
  if (!course) return { primary: '#7C3AED', light: '#A78BFA', bg: 'rgba(124, 58, 237, 0.18)' };
  if (course.isProgram) return { primary: '#EC4899', light: '#F472B6', bg: 'rgba(236, 72, 153, 0.18)' };
  if (course.isService) return { primary: '#D7B66A', light: '#E5C77B', bg: 'rgba(215, 182, 106, 0.18)' };
  if (course.eventType === 'webinar') return { primary: '#06B6D4', light: '#22D3EE', bg: 'rgba(6, 182, 212, 0.18)' };
  return CATEGORY_COLORS[course.category] || { primary: '#7C3AED', light: '#A78BFA', bg: 'rgba(124, 58, 237, 0.18)' };
}