import React from 'react';
import { motion } from 'framer-motion';

export default function SectionWrapper({ children, className = '', id, alt = false }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${alt ? 'bg-sandstone' : ''} ${className}`}>
      
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </motion.section>);

}