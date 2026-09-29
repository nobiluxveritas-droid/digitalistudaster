import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseDrive() {
  const course = getCourseBySlug('google-drive');
  return <CourseDetailPage course={course} />;
}