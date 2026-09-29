/**
 * Dátum-specifikus vásárlás segédfüggvény.
 * Hozzáadja a tanfolyamot + dátumot a kosárhoz, és a pénztárhoz navigál.
 */
import { addToCart } from './cart';
import { getActivePrice } from '@/data';

export function buyWithDate(course, event) {
  if (!course || !event) return;
  const priceInfo = getActivePrice(course, event);
  const price = priceInfo?.current ?? 0;
  const eventType = event.eventType || event.event_type;

  addToCart({
    id: `${course.id}-${event.date}`,
    title: course.title,
    price,
    date: event.date,
    time: event.start_time,
    courseId: course.id,
    courseSlug: course.slug,
    isWebinar: eventType === 'webinar',
  });

  window.location.href = '/checkout';
}