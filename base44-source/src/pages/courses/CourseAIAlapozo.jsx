import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseAIAlapozo() {
  const course = getCourseBySlug('ai-alapozo');
  return <CourseDetailPage course={course} />;
}