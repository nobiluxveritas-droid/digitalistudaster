import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, FileText, Wrench } from 'lucide-react';

/**
 * Kapcsolódó Digitális TudásTér ajánlatok kártyái.
 * Tanfolyamok, felmérők, szolgáltatások.
 *
 * Props:
 * - offerings: [{ title, link, type }] - type: 'course' | 'survey' | 'service'
 */
const TYPE_CONFIG = {
  course: { icon: GraduationCap, label: 'Képzés', color: '#F97316' },
  survey: { icon: FileText, label: 'Felmérő', color: '#7C3AED' },
  service: { icon: Wrench, label: 'Szolgáltatás', color: '#059669' },
};

export default function RelatedTrainingCards({ offerings = [] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const prefersReduced = useReducedMotion();

  if (!offerings || offerings.length === 0) return null;

  return (
    <div ref={ref} className="my-10">
      <h3 className="text-lg font-black text-deep-purple mb-4 flex items-center gap-2">
        <GraduationCap className="w-5 h-5" /> Kapcsolódó a Digitális TudásTértől
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {offerings.map((offering, i) => {
          const config = TYPE_CONFIG[offering.type] || TYPE_CONFIG.course;
          const Icon = config.icon;
          return (
            <motion.div
              key={i}
              initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
              animate={inView && !prefersReduced ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={offering.link}
                className="group block h-full rounded-2xl bg-white border border-soft-border p-5 hover:shadow-lg hover:-translate-y-1 transition-all"
                style={{ borderLeft: `3px solid ${config.color}` }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${config.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: config.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: config.color }}>
                      {config.label}
                    </span>
                    <p className="font-bold text-graphite text-sm leading-snug group-hover:text-pulse-orange transition-colors">
                      {offering.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-graphite/30 group-hover:text-pulse-orange group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}