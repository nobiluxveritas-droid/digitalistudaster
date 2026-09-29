import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseShoprenterHalado() {
  const course = getCourseBySlug('shoprenter-admin-halado');
  return <CourseDetailPage course={course} />;
}