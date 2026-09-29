import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseWeboldalKihivas() {
  const course = getCourseBySlug('weboldal-kihivas');
  return <CourseDetailPage course={course} />;
}