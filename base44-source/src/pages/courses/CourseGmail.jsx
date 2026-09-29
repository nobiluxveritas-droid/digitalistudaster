import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseGmail() {
  const course = getCourseBySlug('google-gmail');
  return <CourseDetailPage course={course} />;
}