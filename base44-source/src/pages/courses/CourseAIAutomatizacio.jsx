import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseAIAutomatizacio() {
  const course = getCourseBySlug('ai-automatizacio-cegeknek');
  return <CourseDetailPage course={course} />;
}