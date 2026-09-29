/**
 * DEPRECATED - Ez a fájl a központi src/data/ forrásra delegál.
 * Új kód: import { ... } from '@/data'
 * Ez a fájl csak backward compatibility-t biztosít a 30+ meglévő importnak.
 */
export {
  COURSE_CATEGORIES,
  COURSES,
  getCourseBySlug,
  getCourseById,
  getCoursesByCategory,
  getFeaturedCourses,
  getCategoryBySlug,
  getCategoryByName,
} from '../data/courseCatalog';

import { formatPrice as _formatPrice } from '../data/pricingLogic';
export function formatPrice(price) {
  return _formatPrice(price);
}