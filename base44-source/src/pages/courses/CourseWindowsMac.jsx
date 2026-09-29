import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseWindowsMac() {
  const course = getCourseBySlug('windows-mac-alapismeretek');
  return <CourseDetailPage course={course} />;
}