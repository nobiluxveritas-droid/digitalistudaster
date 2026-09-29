/**
 * DEPRECATED - Ez a fájl a központi src/data/ forrásra delegál.
 * Új kód: import { ... } from '@/data'
 */
export {
  getActivePrice,
  getPriceDisplay,
  formatPrice,
  getTimeUntilEarlyBird,
  INTRO_PRICE_UNTIL,
  NORMAL_PRICE_FROM,
  EARLYBIRD_RULES,
} from '../data/pricingLogic';