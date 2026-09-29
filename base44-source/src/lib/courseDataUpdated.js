/**
 * DEPRECATED - Ez a fájl a központi src/data/ forrásra delegál.
 * Új kód: import { ... } from '@/data'
 * Backward compatibility a courseDataUpdated.js importokhoz.
 */
export {
  COURSES_PRICING,
  getCoursePrice,
  getCourseInfo,
  getAllCoursesForCategory,
  PRICE_CUTOFF_DATE,
  EARLYBIRD_RULES,
} from '../data';