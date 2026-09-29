import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseCanvaHalado() {
  const course = getCourseBySlug('canva-halado');
  return <CourseDetailPage course={course} />;
}