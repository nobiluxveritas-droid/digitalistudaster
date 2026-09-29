import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseAIMunkaban() {
  const course = getCourseBySlug('ai-munkaban');
  return <CourseDetailPage course={course} />;
}