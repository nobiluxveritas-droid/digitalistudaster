import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseVallalkozoiAlapok() {
  const course = getCourseBySlug('vallalkozoi-digitalis-alapok');
  return <CourseDetailPage course={course} />;
}