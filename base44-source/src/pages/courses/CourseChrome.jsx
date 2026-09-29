import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseChrome() {
  const course = getCourseBySlug('google-chrome');
  return <CourseDetailPage course={course} />;
}