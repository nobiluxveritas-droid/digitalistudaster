import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseGoogleAllIn() {
  const course = getCourseBySlug('google-all-in');
  return <CourseDetailPage course={course} />;
}