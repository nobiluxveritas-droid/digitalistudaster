import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Clock, Briefcase, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import BuyButton from '../shared/BuyButton';
import {
  getUpcomingEvents, enrichEvent, formatEventDate, formatEventTime,
  getCourseById, getActivePrice, formatPrice } from
'@/data';
import { getCourseLevel } from '../../lib/courseHelpers';

const LEVEL_STYLES = {
  'kezdő': { bg: '#F0FDF4', color: '#166534' },
  'haladó': { bg: '#EFF6FF', color: '#1E40AF' },
  'pro': { bg: '#F5F3FF', color: '#6B21A8' },
  'projektprogram': { bg: '#FFF7ED', color: '#9A3412' },
  'céges': { bg: '#F5F3FF', color: '#5B21B6' }
};

export default function UpcomingCourses() {
  const allUpcoming = getUpcomingEvents(50);
  const events = allUpcoming.
  filter((e) =>
  e.is_featured === true && (
  e.eventType === 'single_course' || e.eventType === 'project_program' || e.eventType === 'webinar')
  ).
  slice(0, 6);
  if (!events || events.length === 0) return null;

  const enriched = events.map((e) => {
    const enriched = enrichEvent(e);
    const course = e.course_id ? getCourseById(e.course_id) : null;
    const level = course ? getCourseLevel(course) : 'kezdő';
    return { ...enriched, course, level };
  });

  return null;






























































































































































}