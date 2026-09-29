import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseAIOtthon() {
  const course = getCourseBySlug('ai-otthon');
  return <CourseDetailPage course={course} />;
}