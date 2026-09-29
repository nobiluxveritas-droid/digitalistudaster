import React from 'react';
import { trackCourseView } from '../../lib/analytics';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Clock, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CourseCard({ title, description, icon: Icon, level, duration, path, tags = [] }) {
  const levelColors = {
    'Kezdő': 'bg-green-100 text-green-700',
    'Haladó': 'bg-amber-100 text-amber-700',
    'Pro': 'bg-purple-100 text-purple-700',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={path} className="block group" onClick={() => trackCourseView(title)}>
        <div className="bg-white rounded-3xl border border-soft-border p-6 h-full hover:shadow-xl hover:shadow-pulse-orange/5 transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-blob-orange opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="w-12 h-12 rounded-2xl bg-light-orange flex items-center justify-center mb-4">
            {Icon && <Icon className="w-6 h-6 text-pulse-orange" />}
          </div>

          <h3 className="font-bold text-lg text-graphite mb-2 group-hover:text-deep-purple transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {level && (
              <Badge variant="secondary" className={`text-xs ${levelColors[level] || 'bg-secondary'}`}>
                <BarChart3 className="w-3 h-3 mr-1" />
                {level}
              </Badge>
            )}
            {duration && (
              <Badge variant="secondary" className="text-xs bg-sandstone text-muted-foreground">
                <Clock className="w-3 h-3 mr-1" />
                {duration}
              </Badge>
            )}
          </div>

          <div className="flex items-center text-sm font-semibold text-pulse-orange group-hover:gap-2 transition-all">
            Részletek <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}