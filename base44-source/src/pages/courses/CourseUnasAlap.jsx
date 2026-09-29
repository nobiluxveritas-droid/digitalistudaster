import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseUnasAlap() {
  const course = getCourseBySlug('unas-admin-alap');
  return <CourseDetailPage course={course} />;
}