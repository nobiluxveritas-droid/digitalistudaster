import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseUnasHalado() {
  const course = getCourseBySlug('unas-admin-halado');
  return <CourseDetailPage course={course} />;
}