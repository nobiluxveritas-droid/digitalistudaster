import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseCanvaAlapok() {
  const course = getCourseBySlug('canva-alapok');
  return <CourseDetailPage course={course} />;
}