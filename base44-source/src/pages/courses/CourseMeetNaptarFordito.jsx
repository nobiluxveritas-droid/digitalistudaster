import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseMeetNaptarFordito() {
  const course = getCourseBySlug('google-meet-naptar-fordito');
  return <CourseDetailPage course={course} />;
}