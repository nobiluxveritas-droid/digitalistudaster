import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseUnasTeljes() {
  const course = getCourseBySlug('unas-admin-teljes');
  return <CourseDetailPage course={course} />;
}