import React from 'react';
import { motion } from 'framer-motion';
import HeroCalendar from './HeroCalendar';
import NextCourseHighlight from './NextCourseHighlight';

/**
 * Kombinált hero szekció: "Következő tanfolyam" kiemelő + prémium havi naptár.
 * Dark theme, a hero szekcióba illesztve.
 */
export default function HeroCalendarSection({ events }) {
  if (!events || events.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="relative z-10 max-w-6xl mx-auto mt-10 md:mt-14"
    >
      <div className="grid lg:grid-cols-5 gap-4 md:gap-6 items-stretch">
        {/* Next course highlight - 2/5 width on desktop */}
        <div className="lg:col-span-2">
          <NextCourseHighlight events={events} />
        </div>
        {/* Calendar - 3/5 width on desktop */}
        <div className="lg:col-span-3">
          <HeroCalendar events={events} />
        </div>
      </div>
    </motion.div>
  );
}