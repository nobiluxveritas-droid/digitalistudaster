import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseTelefonAlapok() {
  const course = getCourseBySlug('android-iphone-alapismeretek');
  return <CourseDetailPage course={course} />;
}