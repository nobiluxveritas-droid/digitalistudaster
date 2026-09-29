import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseShoprenterTeljes() {
  const course = getCourseBySlug('shoprenter-admin-teljes');
  return <CourseDetailPage course={course} />;
}