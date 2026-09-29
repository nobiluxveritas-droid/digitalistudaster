import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

/**
 * Fetches visible, upcoming CourseOccurrence records for a given course slug.
 * Falls back silently — static events still render if no occurrences exist.
 */
export function useCourseOccurrences(courseSlug) {
  const [occurrences, setOccurrences] = useState([]);

  useEffect(() => {
    if (!courseSlug) return;
    let cancelled = false;
    const fetchOccs = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const res = await base44.entities.CourseOccurrence.filter({ course_slug: courseSlug }, '-date', 50);
        if (cancelled) return;
        const valid = (res || []).filter(o => o.date >= today && o.is_visible !== false);
        setOccurrences(valid);
      } catch (e) { /* ignore — static events still work */ }
    };
    fetchOccs();
    return () => { cancelled = true; };
  }, [courseSlug]);

  return occurrences;
}